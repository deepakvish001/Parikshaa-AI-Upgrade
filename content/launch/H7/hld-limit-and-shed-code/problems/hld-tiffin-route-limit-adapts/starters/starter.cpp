#include <bits/stdc++.h>
using namespace std;

class Limiter {
public:
    Limiter(int low, int high, int target, int keep) {
        // TODO: the settings, and the state it starts in
    }

    long long start() {
        return 1;
    }

    void done(long long token, int took) {
    }
};

// ---- The program around your class. ----
int main() {
    int q, low, high, target, keep;
    cin >> q >> low >> high >> target >> keep;
    Limiter limiter(low, high, target, keep);
    map<string, pair<long long, int>> calls;  // name -> its token and when it was asked
    for (int i = 1; i < q; i++) {
        string kind, name;
        int now;
        cin >> kind >> now >> name;
        if (kind == "ask") {
            long long token = limiter.start();
            if (token != 0) calls[name] = {token, now};
            cout << name << (token != 0 ? " sent\n" : " refused\n");
        } else if (calls.count(name)) {
            auto [token, at] = calls[name];
            calls.erase(name);
            limiter.done(token, now - at);
        }
    }
}
