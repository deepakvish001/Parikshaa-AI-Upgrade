#include <bits/stdc++.h>
using namespace std;

// Return the number of different believed tales modulo 1000000007.
long long countTales(int d, const vector<int>& p) {
    const long long mod = 1000000007;
    vector<long long> marks(p.begin(), p.end());
    sort(marks.begin(), marks.end());
    marks.erase(unique(marks.begin(), marks.end()), marks.end());
    int size = marks.size();
    vector<long long> tree(size + 1, 0), ending(size, 0);
    auto prefix = [&](int i) {
        long long sum = 0;
        for (; i > 0; i &= i - 1) sum += tree[i];
        return sum;
    };
    long long total = 0;
    for (long long x : p) {
        int at = lower_bound(marks.begin(), marks.end(), x) - marks.begin();
        int low = lower_bound(marks.begin(), marks.end(), x - d) - marks.begin();
        int high = upper_bound(marks.begin(), marks.end(), x + d) - marks.begin();
        long long near = ((1 + prefix(high) - prefix(low)) % mod + mod) % mod;
        long long change = near - ending[at];
        ending[at] = near;
        total = ((total + change) % mod + mod) % mod;  // viz: day
        for (int i = at + 1; i <= size; i += i & -i) tree[i] = (tree[i] + change) % mod;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << countTales(d, p) << '\n';
    return 0;
}
