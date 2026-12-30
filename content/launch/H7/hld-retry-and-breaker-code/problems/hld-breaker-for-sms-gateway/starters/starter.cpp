#include <bits/stdc++.h>
using namespace std;

class Breaker {
    public:
        Breaker(int limit, int rest, int probes) {
            // TODO: the settings, and the state it starts in
        }

        long long allow(int now) {
            return 1;
        }

        void done(int now, bool ok, long long token) {
        }
};

// ---- The program around your class. ----
int main() {
    int q, limit, rest, probes;
    cin >> q >> limit >> rest >> probes;
    Breaker breaker(limit, rest, probes);
    map<string, long long> tokens;
    for (int i = 1; i < q; i++) {
        string kind, name;
        int now;
        cin >> kind >> now >> name;
        if (kind == "ask") {
            long long token = breaker.allow(now);
            if (token != 0) tokens[name] = token;
            cout << name << (token != 0 ? " sent\n" : " refused\n");
        } else if (tokens.count(name)) {
            long long token = tokens[name];
            tokens.erase(name);
            breaker.done(now, kind == "ok", token);
        }
    }
}
