#include <bits/stdc++.h>
using namespace std;

struct Token {
    int id, owner, stamp;
    long long priority;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<Token> waiting;
    for (int turn = 1; turn <= q; turn++) {
        string kind;
        cin >> kind;
        if (kind == "ADD") {
            int id, u;
            long long p;
            cin >> id >> u >> p;
            bool found = false;
            for (auto& t : waiting)
                if (t.id == id) found = true;
            if (!found) waiting.push_back({id, u, turn, p});
            cout << (found ? "DUPLICATE" : "OK") << '\n';
        } else if (kind == "CANCEL" || kind == "BOOST") {
            int id;
            long long d = 0;
            cin >> id;
            if (kind == "BOOST") cin >> d;
            int at = -1;
            for (int i = 0; i < (int)waiting.size(); i++)
                if (waiting[i].id == id) at = i;
            if (at < 0) {
                cout << "MISSING\n";
            } else if (kind == "CANCEL") {
                waiting.erase(waiting.begin() + at);
                cout << "OK\n";
            } else {
                waiting[at].priority += d;
                waiting[at].stamp = turn;
                cout << waiting[at].priority << '\n';
            }
        } else if (kind == "SERVE") {
            if (waiting.empty()) {
                cout << "EMPTY\n";
                continue;
            }
            int best = 0;
            for (int i = 1; i < (int)waiting.size(); i++) {
                const Token &a = waiting[i], &b = waiting[best];
                if (a.priority > b.priority || (a.priority == b.priority && a.stamp < b.stamp)) best = i;
            }
            cout << waiting[best].id << '\n';
            waiting.erase(waiting.begin() + best);
        } else {
            int u;
            cin >> u;
            size_t before = waiting.size();
            waiting.erase(remove_if(waiting.begin(), waiting.end(), [u](const Token& t) { return t.owner == u; }),
                          waiting.end());
            cout << before - waiting.size() << '\n';
        }
    }
    return 0;
}
