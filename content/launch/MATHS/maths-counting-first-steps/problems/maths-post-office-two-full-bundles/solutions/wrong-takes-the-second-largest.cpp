#include <bits/stdc++.h>
using namespace std;

// Return the answer (or -1) for every m in queries.
vector<long long> twoBundles(vector<int> c, const vector<int>& queries) {
    sort(c.begin(), c.end());
    int k = c.size();
    vector<long long> prefix(k + 1, 0);
    for (int i = 0; i < k; i++) prefix[i + 1] = prefix[i] + c[i];
    vector<long long> answer;
    for (int m : queries) {
        if (k < 2 || c[k - 2] < m) {
            answer.push_back(-1);  // viz: no
            continue;
        }
        int small = lower_bound(c.begin(), c.end(), m - 1) - c.begin();
        long long others = prefix[small] + (long long)(k - small) * (m - 1);  // viz: sum
        answer.push_back(others - (m - 1) + c[k - 2] + 1);  // viz: put
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<int> c(k), queries(q);
    for (int& x : c) cin >> x;
    for (int& x : queries) cin >> x;
    for (long long v : twoBundles(c, queries)) cout << v << ' ';
    cout << '\n';
    return 0;
}
