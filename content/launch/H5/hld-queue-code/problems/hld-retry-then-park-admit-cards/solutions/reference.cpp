#include <bits/stdc++.h>
using namespace std;

class Retrier {
    using Card = tuple<int, int, string>;  // ready time, number, name

    int first, cap, tries;
    priority_queue<Card, vector<Card>, greater<Card>> waiting;
    int number = 0;
    unordered_map<string, int> failed;
    vector<string> dead;

    void join(const string& name, int ready) {
        waiting.push({ready, ++number, name});
    }

public:
    Retrier(int first, int cap, int tries) : first(first), cap(cap), tries(tries) {}

    void add(int now, const string& name) {
        failed[name] = 0;
        join(name, now);
    }

    optional<string> take(int now) {
        if (waiting.empty() || get<0>(waiting.top()) > now) return nullopt;
        string name = get<2>(waiting.top());
        waiting.pop();
        return name;
    }

    void result(int now, const string& name, const string& what) {
        if (what == "ok") {
            failed.erase(name);
            return;
        }
        int k = ++failed[name];
        if (what == "wrong" || k == tries) dead.push_back(name);
        else join(name, now + min<long long>(cap, (long long)first << (k - 1)));
    }

    vector<string> parked() {
        return dead;
    }

    void again(int now) {
        for (const string& name : dead) add(now, name);
        dead.clear();
    }
};

// ---- The program around your class. ----
int main() {
    int q, first, cap, tries;
    cin >> q >> first >> cap >> tries;
    Retrier retrier(first, cap, tries);
    deque<string> taken;
    for (int i = 1; i < q; i++) {
        string kind;
        int now;
        cin >> kind >> now;
        if (kind == "add") {
            string name;
            cin >> name;
            retrier.add(now, name);
        } else if (kind == "take") {
            optional<string> name = retrier.take(now);
            if (name) taken.push_back(*name);
            cout << "try " << name.value_or("-") << "\n";
        } else if (kind == "parked") {
            vector<string> names = retrier.parked();
            cout << "parked";
            for (const string& name : names) cout << " " << name;
            cout << (names.empty() ? " -\n" : "\n");
        } else if (kind == "again") {
            retrier.again(now);
        } else if (!taken.empty()) {
            string name = taken.front();
            taken.pop_front();
            retrier.result(now, name, kind);
        }
    }
}
