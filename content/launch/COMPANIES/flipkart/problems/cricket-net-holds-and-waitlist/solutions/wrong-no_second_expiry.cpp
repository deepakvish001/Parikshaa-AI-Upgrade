#include <bits/stdc++.h>
using namespace std;

class Academy {
    enum State { NONE, HELD, PAID, WAITING, EXPIRED, BUMPED, CANCELLED };
    static constexpr int LIMIT = 100005;
    long long hold;
    int freeNets;
    vector<int> state, prio;
    vector<long long> ends;
    int total[7] = {0};
    deque<int> due;
    vector<int> stacks[4];
    deque<int> queues[4];

    void moveTo(int x, int s) {
        if (state[x] != NONE) total[state[x]]--;
        state[x] = s;
        total[s]++;
    }
    void startHold(int x, long long at) {
        moveTo(x, HELD);
        ends[x] = at + hold;
        due.push_back(x);
        stacks[prio[x]].push_back(x);
    }
    void release(long long at) {
        for (int p = 3; p >= 1; p--) {
            while (!queues[p].empty()) {
                int x = queues[p].front();
                queues[p].pop_front();
                if (state[x] == WAITING) {
                    startHold(x, at);
                    return;
                }
            }
        }
        freeNets++;
    }
    void advance(long long t) {
        size_t old = due.size();
        for (size_t i = 0; i < old && ends[due.front()] <= t; i++) {
            int x = due.front();
            due.pop_front();
            if (state[x] == HELD) {
                moveTo(x, EXPIRED);
                release(ends[x]);
            }
        }
    }

public:
    Academy(int c, long long h) {
        hold = h;
        freeNets = c;
        state.assign(LIMIT, NONE);
        prio.assign(LIMIT, 0);
        ends.assign(LIMIT, 0);
    }
    string book(long long t, int x, int pr) {
        advance(t);
        if (state[x] != NONE) return "ERR DUPLICATE";
        prio[x] = pr;
        if (freeNets > 0) {
            freeNets--;
            startHold(x, t);
            return "HELD";
        }
        for (int low = 1; low < pr; low++) {
            vector<int>& s = stacks[low];
            while (!s.empty() && state[s.back()] != HELD) s.pop_back();
            if (!s.empty()) {
                int victim = s.back();
                s.pop_back();
                moveTo(victim, BUMPED);
                startHold(x, t);
                return "HELD BUMPED " + to_string(victim);
            }
        }
        moveTo(x, WAITING);
        queues[pr].push_back(x);
        return "WAITING";
    }
    string pay(long long t, int x) {
        advance(t);
        if (state[x] == NONE) return "ERR NO_BOOKING";
        if (state[x] != HELD) return "ERR NOT_HELD";
        moveTo(x, PAID);
        return "OK";
    }
    string cancel(long long t, int x) {
        advance(t);
        int was = state[x];
        if (was == NONE) return "ERR NO_BOOKING";
        if (was != HELD && was != PAID && was != WAITING) return "ERR NOT_ACTIVE";
        moveTo(x, CANCELLED);
        if (was != WAITING) release(t);
        return "OK";
    }
    string status(long long t, int x) {
        advance(t);
        const char* words[] = {"ERR NO_BOOKING", "HELD", "PAID", "WAITING", "EXPIRED", "BUMPED", "CANCELLED"};
        return words[state[x]];
    }
    string report(long long t) {
        advance(t);
        string out = to_string(total[HELD]);
        for (int s = PAID; s <= BUMPED; s++) out += " " + to_string(total[s]);
        return out;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, q;
    long long h;
    cin >> c >> h >> q;
    Academy academy(c, h);
    while (q--) {
        string cmd, reply;
        long long t;
        int x = 0, pr = 0;
        cin >> cmd >> t;
        if (cmd != "REPORT") cin >> x;
        if (cmd == "BOOK") { cin >> pr; reply = academy.book(t, x, pr); }
        else if (cmd == "PAY") reply = academy.pay(t, x);
        else if (cmd == "CANCEL") reply = academy.cancel(t, x);
        else if (cmd == "STATUS") reply = academy.status(t, x);
        else reply = academy.report(t);
        cout << reply << '\n';  // viz: run
    }
    return 0;
}
