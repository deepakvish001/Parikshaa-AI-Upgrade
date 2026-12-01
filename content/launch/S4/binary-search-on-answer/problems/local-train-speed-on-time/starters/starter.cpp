#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string hs;
    cin >> n >> hs;
    size_t dot = hs.find('.');
    long long h = stoll(hs.substr(0, dot)) * 100 + stoll(hs.substr(dot + 1));   // H in hundredths
    vector<long long> d(n);
    for (auto &x : d) cin >> x;
    long long ans = -1;
    // TODO: the smallest speed whose run ends within h hundredths, or -1
    cout << ans << '\n';
    return 0;
}
