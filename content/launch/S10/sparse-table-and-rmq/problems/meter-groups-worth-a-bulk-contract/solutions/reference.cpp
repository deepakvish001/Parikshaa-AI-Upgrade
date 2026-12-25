#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long g;
    int first, last;
};

// Return the number of groups whose gcd times length is at least t.
long long countGroups(const vector<int>& a, long long t) {
    vector<Block> blocks, fresh;
    long long total = 0;
    for (int r = 0; r < (int)a.size(); r++) {
        long long x = a[r];
        fresh.clear();
        blocks.push_back({x, r, r});
        for (const Block& b : blocks) {
            long long h = __gcd(b.g, x);
            if (!fresh.empty() && fresh.back().g == h) fresh.back().last = b.last;
            else fresh.push_back({h, b.first, b.last});
        }
        blocks.swap(fresh);
        for (const Block& b : blocks) {
            long long need = (t + b.g - 1) / b.g;
            long long limit = std::min<long long>(b.last, r - need + 1);
            if (limit >= b.first) total += limit - b.first + 1;  // viz: add
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countGroups(a, t) << '\n';
    return 0;
}
