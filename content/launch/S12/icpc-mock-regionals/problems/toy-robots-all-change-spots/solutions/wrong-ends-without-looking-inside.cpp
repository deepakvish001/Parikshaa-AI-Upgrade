#include <bits/stdc++.h>
using namespace std;

bool smallBlock(int m, int K, int at, int used, int sum, vector<int>& q) {
    if (at == m) return sum == K;
    for (int v = 0; v < m; v++) {
        if (v == at || (used >> v & 1)) continue;
        q[at] = v;
        if (smallBlock(m, K, at + 1, used | 1 << v, sum + abs(v - at), q)) return true;
    }
    return false;
}

// Return the new spots of the robots on spots 1..n, or an empty vector if it is impossible.
vector<int> newSpots(int n, long long K) {
    long long low = n + n % 2;
    if (n < 2 || K % 2 || K < low || K > 1LL * n * n / 2) return {};
    vector<int> p(n, 0);
    int left = 0, m = n;
    while (m > 0) {
        if (K <= 2LL * m - 2) {
            int size = max(2 + m % 2, (int)(K - m + 2));
            for (int i = left; i < left + size - 1; i++) p[i] = i + 2;
            p[left + size - 1] = left + 1;  // viz: ring
            for (int i = left + size; i < left + m; i += 2) p[i] = i + 2, p[i + 1] = i + 1;
            break;
        }
        if (m <= 7) {
            vector<int> q(m);
            smallBlock(m, (int)K, 0, 0, 0, q);
            for (int i = 0; i < m; i++) p[left + i] = left + q[i] + 1;
            break;
        }
        int inside = m - 2 + (m - 2) % 2;
        int right = left + m - 1;
        if (K - 2LL * (m - 1) >= 0) {
            p[left] = right + 1; p[right] = left + 1;  // viz: ends
            K -= 2LL * (m - 1);
            left++;
        } else {
            p[right - 1] = right + 1; p[right] = right;
            K -= 2;
        }
        m -= 2;
    }
    return p;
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
        vector<int> p = newSpots(n, K);
        if (p.empty()) cout << -1;
        for (size_t i = 0; i < p.size(); i++) cout << (i ? " " : "") << p[i];
        cout << '\n';
    }
    return 0;
}
