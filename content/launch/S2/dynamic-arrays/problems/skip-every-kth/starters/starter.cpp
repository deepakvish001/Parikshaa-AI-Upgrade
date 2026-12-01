#include <bits/stdc++.h>
using namespace std;

// Return a NEW list without the k-th, 2k-th, ... values (positions counted from 1).
vector<long long> skipEveryKth(const vector<long long>& v, int k) {
    vector<long long> kept;
    // TODO: your code here
    return kept;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> v;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        v.push_back(x);
    }
    vector<long long> kept = skipEveryKth(v, k);
    string out = to_string(kept.size()) + "\n";
    for (size_t i = 0; i < kept.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(kept[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
