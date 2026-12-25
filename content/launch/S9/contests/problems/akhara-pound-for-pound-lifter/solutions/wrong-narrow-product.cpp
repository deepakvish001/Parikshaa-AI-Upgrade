#include <bits/stdc++.h>
using namespace std;

int strongest(int n, const vector<long long>& lift, const vector<long long>& weight) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        unsigned mine = (unsigned)lift[i] * (unsigned)weight[best];
        unsigned theirs = (unsigned)lift[best] * (unsigned)weight[i];
        if (mine > theirs || (mine == theirs && weight[i] < weight[best])) best = i;
    }
    return best + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> lift(n), weight(n);
    for (auto& x : lift) cin >> x;
    for (auto& x : weight) cin >> x;
    cout << strongest(n, lift, weight) << '\n';
    return 0;
}
