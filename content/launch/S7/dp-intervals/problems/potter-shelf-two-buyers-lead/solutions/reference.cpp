#include <bits/stdc++.h>
using namespace std;

int potLead(const vector<int>& v) {
    int n = v.size();
    vector<int> best(v);
    for (int i = n - 2; i >= 0; i--) {
        for (int j = i + 1; j < n; j++) {
            best[j] = std::max(v[i] - best[j], v[j] - best[j - 1]);  // viz: take
        }
    }
    return best[n - 1];
}

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    cout << potLead(v) << '\n';
    return 0;
}
