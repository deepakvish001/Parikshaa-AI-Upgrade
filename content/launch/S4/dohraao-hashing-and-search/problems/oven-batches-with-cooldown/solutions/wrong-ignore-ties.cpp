#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c;
    cin >> n >> c;
    unordered_map<long long, long long> freq;
    for (int i = 0; i < n; i++) {
        long long t;
        cin >> t;
        freq[t]++;
    }
    long long top = 0;
    for (auto& [t, f] : freq) top = max(top, f);
    // Mistake: the last round has only 1 minute, but every type with top batches needs its own last minute
    long long frame = (top - 1) * (c + 1) + 1;
    cout << max((long long)n, frame) << "\n";
    return 0;
}
