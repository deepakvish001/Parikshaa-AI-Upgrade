#include <bits/stdc++.h>
using namespace std;

vector<int> firstMissing(vector<int> a, int k) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            swap(a[i], a[a[i] - 1]);  // viz: swap
        }
    }
    vector<int> out;
    for (int i = 0; i < n; i++) {
        if (a[i] != i + 1 && (int)out.size() < k) out.push_back(i + 1);  // viz: place
    }
    vector<bool> large(k + 1, false);
    for (int v : a) {
        if (v > n && v <= n + k) large[v - n] = true;
    }
    for (int step = 1; (int)out.size() < k; step++) {
        if (!large[step]) out.push_back(n + step);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> entries(n);
    for (int& x : entries) cin >> x;
    for (int v : firstMissing(entries, k)) cout << v << ' ';
    cout << '\n';
    return 0;
}
