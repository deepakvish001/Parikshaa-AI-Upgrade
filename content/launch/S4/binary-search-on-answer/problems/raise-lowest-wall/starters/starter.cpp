#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long B;
    cin >> n >> B;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    long long ans = 0;
    // TODO: the highest level x such that every section can reach x with at most B bags
    cout << ans << '\n';
    return 0;
}
