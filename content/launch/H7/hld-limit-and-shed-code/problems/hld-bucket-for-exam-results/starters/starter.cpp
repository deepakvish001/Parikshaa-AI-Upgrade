#include <bits/stdc++.h>
using namespace std;

class Buckets {
public:
    Buckets(int size, int tokens, int seconds) {
        // TODO: the settings, and what you keep for each student
    }

    long long ask(const string& user, int now, int cost) {
        return 0;
    }
};

// ---- The program around your class. ----
int main() {
    int q, size, tokens, seconds;
    cin >> q >> size >> tokens >> seconds;
    Buckets buckets(size, tokens, seconds);
    for (int i = 1; i < q; i++) {
        string kind, user;
        int now, cost;
        cin >> kind >> now >> user >> cost;
        long long wait = buckets.ask(user, now, cost);
        cout << user << (wait == 0 ? " served" : " wait " + to_string(wait)) << "\n";
    }
}
