#include <bits/stdc++.h>
using namespace std;

class Retrier {
public:
    Retrier(int first, int cap, int tries) {
        // TODO: the settings, the waiting cards and the parked ones
    }

    void add(int now, const string& name) {
    }

    optional<string> take(int now) {
        return nullopt;
    }

    void result(int now, const string& name, const string& what) {
    }

    vector<string> parked() {
        return {};
    }

    void again(int now) {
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
