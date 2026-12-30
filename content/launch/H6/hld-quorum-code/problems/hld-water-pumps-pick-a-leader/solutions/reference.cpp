#include <bits/stdc++.h>
using namespace std;

enum class State { FOLLOWER, CANDIDATE, LEADER };

// kind is "ask", "vote", "lead" or "heard"; yes has a meaning only in a vote.
struct Message {
    string kind;
    int term;
    bool yes = false;
};

// What survives a crash.
struct Disk {
    int term = 0;
    optional<int> voted;
};

using Send = function<void(int to, const Message& message)>;

class Controller {
public:
    State state = State::FOLLOWER;

    Controller(int me, int n, Disk& disk, Send send) : me(me), n(n), disk(disk), send(send) {}

    void wake() {
        if (state == State::LEADER) return toAll("lead");
        disk.term++;
        disk.voted = me;
        state = State::CANDIDATE;
        voters = {me};
        toAll("ask");
    }

    void receive(int sender, const Message& message) {
        const auto& [kind, t, granted] = message;
        if (t > disk.term) {
            disk.term = t;
            disk.voted = nullopt;
            state = State::FOLLOWER;
        }
        if (kind == "ask") {
            bool yes = t == disk.term && (!disk.voted || *disk.voted == sender);
            if (yes) disk.voted = sender;
            send(sender, Message{"vote", disk.term, yes});
        } else if (kind == "vote") {
            if (state != State::CANDIDATE || t != disk.term || !granted) return;
            voters.insert(sender);
            if (2 * (int)voters.size() > n) {
                state = State::LEADER;
                toAll("lead");
            }
        } else if (kind == "lead") {
            if (t == disk.term && state == State::CANDIDATE) state = State::FOLLOWER;
            send(sender, Message{"heard", disk.term});
        }
    }

private:
    int me, n;
    Disk& disk;
    Send send;
    set<int> voters;

    void toAll(const string& kind) {
        for (int other = 0; other < n; other++)
            if (other != me) send(other, Message{kind, disk.term});
    }
};

// ---- The program around your class. ----
struct Waiting {
    int source, to;
    Message message;
};

string words(const Message& m) {
    return m.kind + " " + to_string(m.term) + (m.kind == "vote" ? m.yes ? " yes" : " no" : "");
}

int main() {
    int q, n;
    cin >> q >> n;
    vector<Waiting> waiting, sent;
    vector<Disk> disks(n);
    auto start = [&](int i) {
        return make_unique<Controller>(i, n, disks[i], [&sent, i](int to, const Message& message) { sent.push_back({i, to, message}); });
    };
    vector<unique_ptr<Controller>> nodes;
    for (int i = 0; i < n; i++) nodes.push_back(start(i));
    const string names[] = {"follower", "candidate", "leader"};
    for (int line = 1; line < q; line++) {
        string kind, head;
        int i;
        cin >> kind >> i;
        head = kind;
        sent.clear();
        if (kind == "wake") {
            nodes[i]->wake();
        } else if (kind == "crash") {
            nodes[i] = start(i);
        } else if (waiting.empty()) {
            cout << "no message\n";
            continue;
        } else {
            int place = i % waiting.size();
            Waiting m = waiting[place];
            if (kind != "copy") waiting.erase(waiting.begin() + place);
            i = m.to;
            if (kind == "lose") {
                cout << "lost " << words(m.message) << " from " << m.source << " to " << i << "\n";
                continue;
            }
            head = words(m.message) + " from " + to_string(m.source);
            nodes[i]->receive(m.source, m.message);
        }
        waiting.insert(waiting.end(), sent.begin(), sent.end());
        cout << head << " | " << i << " " << names[(int)nodes[i]->state] << " term " << disks[i].term;
        for (const Waiting& m : sent) cout << " | to " << m.to << ": " << words(m.message);
        cout << "\n";
    }
}
