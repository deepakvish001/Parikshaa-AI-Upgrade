#include <bits/stdc++.h>
using namespace std;

struct Entry {
    int term;
    string ball;
};

// What append returns.
struct Answer {
    int term;
    bool ok;
    int match;
};

struct Follower {
    int term;
    vector<Entry> log;
    int commit = 0;

    Follower(int term, vector<Entry> log) : term(term), log(log) {}

    Answer append(int t, int prev, int prevTerm, const vector<Entry>& entries, int commit) {
        if (t < term) return Answer{term, false, 0};
        term = t;
        if (prev > 0 && ((int)log.size() < prev || log[prev - 1].term != prevTerm)) return Answer{term, false, 0};
        size_t i = prev;
        for (const Entry& entry : entries) {
            if (i < log.size() && log[i].term != entry.term) log.erase(log.begin() + i, log.end());
            if (i == log.size()) log.push_back(entry);
            i++;
        }
        int match = prev + (int)entries.size();
        this->commit = max(this->commit, min(commit, match));
        return Answer{term, true, match};
    }
};

struct Leader {
    int term;
    vector<Entry> log;
    int n;
    int commit = 0;
    bool over = false;
    vector<int> next, match;  // by the follower's number; place 0 is not used

    Leader(int term, vector<Entry> log, int n) : term(term), log(log), n(n), next(n, (int)log.size() + 1), match(n, 0) {}

    void reply(int f, int t, bool ok, int match) {
        if (t > term) {
            over = true;
            return;
        }
        int& known = this->match[f];
        if (!ok) {
            next[f] = max(next[f] - 1, known + 1);
            return;
        }
        known = max(known, match);
        next[f] = known + 1;
        for (int place = log.size(); place > commit && log[place - 1].term == term; place--) {
            int have = 1;
            for (int other = 1; other < n; other++) have += this->match[other] >= place;
            if (2 * have > n) {
                commit = place;
                return;
            }
        }
    }
};

// ---- The program around your classes. ----
// A message to a follower, or a follower's answer to the leader (to is 0).
struct Waiting {
    int source, to;
    int t = 0, prev = 0, prevTerm = 0;
    vector<Entry> entries;
    int commit = 0;
    Answer answer{0, false, 0};
};

void printLog(int i, int commit, const vector<Entry>& log) {
    cout << "log " << i << " commit " << commit;
    for (const Entry& e : log) cout << " " << e.term << ":" << e.ball;
    cout << "\n";
}

int main() {
    int q, n, most;
    string line;
    cin >> q >> n >> most;
    getline(cin, line);
    vector<Follower> servers;  // server 0 stands here too, but only the leader below is used
    for (int i = 0; i < n; i++) {
        getline(cin, line);
        istringstream words(line);
        int term;
        words >> term;
        vector<Entry> log;
        int t;
        char colon;
        string ball;
        while (words >> t >> colon >> ball) log.push_back({t, ball});
        servers.emplace_back(term, log);
    }
    Leader leader(servers[0].term, servers[0].log, n);
    vector<Waiting> waiting;
    for (int c = 0; c < q - 1 - n; c++) {
        string kind, x;
        cin >> kind >> x;
        if (kind == "ball" || kind == "send") {
            if (leader.over) {
                cout << "no leader\n";
            } else if (kind == "ball") {
                leader.log.push_back({leader.term, x});
                cout << "ball at " << leader.log.size() << "\n";
            } else {
                int f = stoi(x), prev = leader.next[f] - 1;
                int prevTerm = prev > 0 ? leader.log[prev - 1].term : 0;
                int end = min(prev + most, (int)leader.log.size());
                vector<Entry> entries(leader.log.begin() + prev, leader.log.begin() + end);
                waiting.push_back({0, f, leader.term, prev, prevTerm, entries, leader.commit});
                cout << "to " << f << ": prev " << prev << " term " << prevTerm << ", entries " << entries.size() << ", commit " << leader.commit << "\n";
            }
            continue;
        }
        if (waiting.empty()) {
            cout << "no message\n";
            continue;
        }
        int place = stoi(x) % waiting.size();
        Waiting m = waiting[place];
        if (kind != "copy") waiting.erase(waiting.begin() + place);
        if (kind == "lose") {
            cout << "lost from " << m.source << " to " << m.to << "\n";
        } else if (m.to > 0) {
            Follower& f = servers[m.to];
            Waiting back{m.to, 0};
            back.answer = f.append(m.t, m.prev, m.prevTerm, m.entries, m.commit);
            waiting.push_back(back);
            const Answer& a = back.answer;
            cout << m.to << ": " << (a.ok ? "yes " : "no ") << a.match << " term " << a.term << ", length " << f.log.size() << ", commit " << f.commit << "\n";
        } else if (leader.over) {
            cout << "no leader\n";
        } else {
            leader.reply(m.source, m.answer.term, m.answer.ok, m.answer.match);
            if (leader.over) cout << "leader over\n";
            else cout << "from " << m.source << ": leader commit " << leader.commit << "\n";
        }
    }
    printLog(0, leader.commit, leader.log);
    for (int i = 1; i < n; i++) printLog(i, servers[i].commit, servers[i].log);
}
