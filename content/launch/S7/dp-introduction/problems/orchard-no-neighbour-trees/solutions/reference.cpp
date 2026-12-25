#include <bits/stdc++.h>
using namespace std;

long long bestPick(const vector<long long>& ripe) {
    long long before = 0, last = 0;
    for (long long guavas : ripe) {
        long long now = max(last, before + guavas);  // viz: tree
        before = last;
        last = now;
    }
    return last;
}

int main() {
    int n;
    cin >> n;
    vector<long long> ripe(n);
    for (auto& x : ripe) cin >> x;
    cout << bestPick(ripe) << '\n';
    return 0;
}
