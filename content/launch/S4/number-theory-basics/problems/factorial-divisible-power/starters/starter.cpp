#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: anything you want to prepare once, before the questions
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n, m;
        cin >> n >> m;
        long long ans = 0;   // TODO: the largest k such that m^k divides n!
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
