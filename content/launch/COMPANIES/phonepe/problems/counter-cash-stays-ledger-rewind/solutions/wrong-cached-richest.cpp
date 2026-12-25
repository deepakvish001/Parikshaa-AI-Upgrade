#include <bits/stdc++.h>
using namespace std;

struct Ledger {
    struct Send {
        int a, b;
        long long x;
        bool done;
    };
    vector<long long> bal;
    int size = 1;
    vector<int> tree;
    int best = 1;
    bool stale = false;
    vector<Send> sends;
    vector<pair<int, int>> log;
    vector<pair<string, int>> marks;
    unordered_map<string, vector<int>> named;

    Ledger(int n) {
        bal.assign(n + 1, 0);
        while (size < n) size *= 2;
        tree.assign(2 * size, 0);
        for (int i = 0; i < n; i++) tree[size + i] = i + 1;
        for (int node = size - 1; node > 0; node--) tree[node] = tree[2 * node];
    }

    // wrong: too slow when many accounts hold money
    void change(int a, long long by) {
        bal[a] += by;  // viz: change
        if (a == best) {
            if (by < 0) stale = true;
        } else if (bal[a] > bal[best] || (bal[a] == bal[best] && a < best)) {
            best = a;
        }
    }

    int findMark(const string& name) {
        auto it = named.find(name);
        return it == named.end() || it->second.empty() ? -1 : it->second.back();
    }

    void cutMarks(int keep) {
        while ((int)marks.size() > keep) {
            named[marks.back().first].pop_back();
            marks.pop_back();
        }
    }

    string cash(int a, long long x) {
        change(a, x);
        return to_string(bal[a]);
    }

    string send(int a, int b, long long x) {
        if (a == b) return "ERROR same_account";
        if (bal[a] < x) return "ERROR low_balance";
        change(a, -x);
        change(b, x);
        sends.push_back({a, b, x, true});
        log.push_back({0, (int)sends.size() - 1});
        return "OK " + to_string(sends.size());
    }

    string reverseTransfer(int id) {
        if (id > (int)sends.size() || !sends[id - 1].done) return "ERROR no_transfer";
        Send& s = sends[id - 1];
        if (bal[s.b] < s.x) return "ERROR low_balance";
        change(s.b, -s.x);
        change(s.a, s.x);
        s.done = false;
        log.push_back({1, id - 1});
        return "OK";
    }

    string mark(const string& name) {
        named[name].push_back(marks.size());
        marks.push_back({name, (int)log.size()});
        return "OK";
    }

    string back(const string& name) {
        int at = findMark(name);
        if (at < 0) return "ERROR no_mark";
        int length = marks[at].second, undone = 0;
        cutMarks(at + 1);
        while ((int)log.size() > length) {
            auto [kind, i] = log.back();
            log.pop_back();
            Send& s = sends[i];
            long long x = kind == 0 ? s.x : -s.x;
            change(s.b, -x);
            change(s.a, x);
            s.done = kind == 1;
            undone++;
        }
        return "OK " + to_string(undone);
    }

    string drop(const string& name) {
        int at = findMark(name);
        if (at < 0) return "ERROR no_mark";
        cutMarks(at);
        return "OK";
    }

    string balance(int a) {
        return to_string(bal[a]);
    }

    string rich() {
        if (stale) best = max_element(bal.begin() + 1, bal.end()) - bal.begin();
        stale = false;
        return to_string(best) + " " + to_string(bal[best]);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    Ledger ledger(n);
    while (q--) {
        string command, name;
        int a, b;
        long long x;
        cin >> command;
        if (command == "CASH") {
            cin >> a >> x;
            cout << ledger.cash(a, x) << '\n';
        } else if (command == "SEND") {
            cin >> a >> b >> x;
            cout << ledger.send(a, b, x) << '\n';
        } else if (command == "REVERSE") {
            cin >> a;
            cout << ledger.reverseTransfer(a) << '\n';
        } else if (command == "MARK") {
            cin >> name;
            cout << ledger.mark(name) << '\n';
        } else if (command == "BACK") {
            cin >> name;
            cout << ledger.back(name) << '\n';
        } else if (command == "DROP") {
            cin >> name;
            cout << ledger.drop(name) << '\n';
        } else if (command == "BALANCE") {
            cin >> a;
            cout << ledger.balance(a) << '\n';
        } else {
            cout << ledger.rich() << '\n';
        }
    }
    return 0;
}
