#include <bits/stdc++.h>
using namespace std;

int firstUnsold(int n, int k, const vector<int>& sale) {
    vector<int> sold(k + 1, 0);
    for (int i = 0; i < n; i++) {
        sold[sale[i]] = 1;  // viz: mark
    }
    for (int code = 1; code <= k; code++) {
        if (sold[code] == 0) return code;  // viz: check
    }
    return 0;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> sale(n);
    for (int& v : sale) cin >> v;
    cout << firstUnsold(n, k, sale) << '\n';
    return 0;
}
