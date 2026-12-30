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

    // TODO: keep what you need

    Controller(int me, int n, Disk& disk, Send send) {
    }

    void wake() {
    }

    void receive(int sender, const Message& message) {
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
