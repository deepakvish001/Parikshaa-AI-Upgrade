#include <bits/stdc++.h>
using namespace std;

class Buckets {
    struct Bucket {
        long long level;
        int last;  // the second the level was true
    };

    // Levels are counted in parts: `unit` parts make one token, and a second adds `gain` parts.
    long long gain, unit, full;
    unordered_map<string, Bucket> buckets;

public:
    Buckets(int size, int tokens, int seconds) : gain(tokens), unit(seconds), full(1LL * size * seconds) {}

    long long ask(const string& user, int now, int cost) {
        Bucket& bucket = buckets.try_emplace(user, Bucket{full, now}).first->second;
        bucket.level = min(full, bucket.level + (now - bucket.last) * gain);
        bucket.last = now;
        long long price = cost * unit;
        if (bucket.level < price) return (price - bucket.level + gain - 1) / gain;
        bucket.level -= price;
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
