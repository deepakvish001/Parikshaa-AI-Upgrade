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
        int n, k;
        cin >> n >> k;
        int ans = 0;   // TODO: how many x from 1 to n have exactly k distinct prime factors
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
