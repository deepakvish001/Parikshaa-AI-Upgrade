#include <bits/stdc++.h>
using namespace std;

void rotateFree(vector<int>& a, const string& bolted, long long k) {
    vector<int> free_at;
    for (int i = 0; i < (int)a.size(); i++)
        if (bolted[i] == '.') free_at.push_back(i);
    int m = free_at.size();
    if (m == 0) return;
    vector<int> values(m);
    for (int i = 0; i < m; i++) values[i] = a[free_at[i]];
    int shift = k % (int)a.size() % m;
    for (int i = 0; i < m; i++) {
        a[free_at[(i + shift) % m]] = values[i];  // viz: move
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    string bolted;
    cin >> bolted;
    rotateFree(a, bolted, k);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
