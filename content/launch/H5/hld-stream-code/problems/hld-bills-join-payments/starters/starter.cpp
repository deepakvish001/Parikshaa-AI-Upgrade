#include <bits/stdc++.h>
using namespace std;

class Matcher {
public:
    Matcher(int before, int after, int late) {
        // TODO: the settings, the mark, and the events you still need
    }

    // The names of the partners, or nullopt for a refused event.
    optional<vector<string>> add(const string& kind, int time, const string& phone, const string& name) {
        return vector<string>{};
    }

    int held() {
        return 0;
    }
};

// ---- The program around your class. ----
int main() {
    int q, before, after, late;
    cin >> q >> before >> after >> late;
    Matcher matcher(before, after, late);
    for (int i = 1; i < q; i++) {
        string kind, phone, name;
        int time;
        cin >> kind >> time >> phone >> name;
        optional<vector<string>> partners = matcher.add(kind, time, phone, name);
        if (!partners) {
            cout << name << " late\n";
            continue;
        }
        cout << name << " pairs";
        for (const string& p : *partners) cout << " " << p;
        cout << (partners->empty() ? " -" : "") << " held " << matcher.held() << "\n";
    }
}
