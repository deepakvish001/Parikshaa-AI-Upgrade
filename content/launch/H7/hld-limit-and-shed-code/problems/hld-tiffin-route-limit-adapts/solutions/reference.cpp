#include <bits/stdc++.h>
using namespace std;

class Limiter {
    int low, high, target, keep;
    int limit, open = 0, good = 0;
    long long round_ = 1;  // a cut starts the next round; a call's token is the round it started in

public:
    Limiter(int low, int high, int target, int keep) : low(low), high(high), target(target), keep(keep), limit(low) {}

    long long start() {
        if (open >= limit) return 0;
        open++;
        return round_;
    }

    void done(long long token, int took) {
        bool busy = 2 * open >= limit;
        open--;
        if (token != round_) return;
        if (took > target) {
            limit = max(low, limit * keep / 100);
            good = 0;
            round_++;
        } else if (busy && ++good == limit) {
            limit = min(high, limit + 1);
            good = 0;
        }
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
