#include <bits/stdc++.h>
using namespace std;

// splitmix64 with an offset picked when the program starts: no fixed set of keys
// can be planned to fall into 1 bucket, unlike the identity hash of std::hash<long long>.
struct SplitMixHash {
    static unsigned long long mix(unsigned long long x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(unsigned long long x) const {
        static const unsigned long long OFFSET =
            chrono::steady_clock::now().time_since_epoch().count();
        return mix(x + OFFSET);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // cnt[x] = how many times card x is in the current window; a key with count 0 is erased,
    // so cnt.size() is the number of different cards.
    unordered_map<long long, int, SplitMixHash> cnt;
    cnt.reserve(w + 1);
    string out;
    for (int i = 0; i < n; i++) {
        cnt[a[i]]++;
        if (i >= w) {
            auto it = cnt.find(a[i - w]);   // the entry that just left the window
            if (it->second == 1) {
                cnt.erase(it);  // viz: drop
            } else {
                it->second--;
            }
        }
        if (i >= w - 1) {
            out += to_string(cnt.size());  // viz: window
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
