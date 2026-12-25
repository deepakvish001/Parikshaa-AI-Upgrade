#include <bits/stdc++.h>
using namespace std;

// Return the total steps for every query, in order.
vector<long long> levelSteps(vector<int> a, const vector<int>& queries) {
    sort(a.begin(), a.end());
    int n = a.size();
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    vector<long long> out;
    for (int x : queries) {
        int k = upper_bound(a.begin(), a.end(), x) - a.begin();
        long long low = (long long)x * k - pre[k];
        long long high = pre[n] - pre[k] - (long long)x * (n - k);
        out.push_back(low + high);  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), queries(q);
    for (int& v : a) cin >> v;
    for (int& v : queries) cin >> v;
    for (long long r : levelSteps(a, queries)) cout << r << '\n';
    return 0;
}
