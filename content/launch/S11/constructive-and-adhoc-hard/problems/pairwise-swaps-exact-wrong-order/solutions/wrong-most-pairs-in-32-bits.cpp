#include <bits/stdc++.h>
using namespace std;

// Return the row after disjoint exchanges with exactly K wrong pairs, or an empty vector if impossible.
vector<int> pairSwaps(int n, long long K) {
    long long most = (int)((unsigned)n * (unsigned)(n - 1)) / 2;
    if (K > most || (n % 2 == 1 && n >= 3 && K == most - 1)) return {};
    vector<int> row(n);
    iota(row.begin(), row.end(), 1);
    int l = 0, r = n - 1;
    while (K > 0) {
        long long size = r - l + 1;
        if (size == 4 && (K == 2 || K == 4)) {
            if (K == 2) {
                swap(row[l], row[l + 1]);
                swap(row[l + 2], row[l + 3]);
            } else {
                swap(row[l], row[l + 2]);
                swap(row[l + 1], row[l + 3]);
            }
            break;
        }
        long long smaller = (size - 1) * (size - 2) / 2;
        bool hole = (size - 1) % 2 == 1 && size >= 4 && K == smaller - 1;
        if (K <= smaller && !hole) {
            r--;  // viz: drop
        } else {
            swap(row[l], row[r]);  // viz: swap
            K -= 2 * size - 3;
            l++;
            r--;
        }
    }
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long K;
        cin >> n >> K;
        vector<int> row = pairSwaps(n, K);
        if (row.empty()) {
            cout << -1 << '\n';
            continue;
        }
        for (int i = 0; i < n; i++) cout << (i ? " " : "") << row[i];
        cout << '\n';
    }
    return 0;
}
