#include <bits/stdc++.h>
using namespace std;

long long bestPick(const vector<long long>& ripe) {
    int before = 0, last = 0;
    for (long long guavas : ripe) {
        int now = max((long long)last, before + guavas);  // viz: tree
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
