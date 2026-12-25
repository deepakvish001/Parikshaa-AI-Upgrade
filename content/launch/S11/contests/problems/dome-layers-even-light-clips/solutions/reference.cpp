#include <bits/stdc++.h>
using namespace std;

long long restfulClips(int n, const vector<int>& left, const vector<int>& right) {
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    vector<unsigned long long> change(n + 2, 0);
    for (size_t i = 0; i < left.size(); i++) {
        unsigned long long code = rng();
        change[left[i]] ^= code;
        change[right[i] + 1] ^= code;
    }
    unordered_map<unsigned long long, int> seen;
    seen.reserve(2 * n + 5);
    seen[0] = 1;
    unsigned long long on = 0, picture = 0;
    long long total = 0;
    for (int t = 1; t <= n; t++) {
        on ^= change[t];
        picture ^= on;
        int& previous = seen[picture];
        total += previous;
        previous++;  // viz: minute
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> left(m), right(m);
    for (int i = 0; i < m; i++) cin >> left[i] >> right[i];
    cout << restfulClips(n, left, right) << '\n';
    return 0;
}
