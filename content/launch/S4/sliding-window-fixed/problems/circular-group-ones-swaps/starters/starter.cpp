#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;   // s[i] == '1' when chair i + 1 has a cousin
    cin >> n >> s;
    int ans = 0;   // TODO: the fewest swaps that seat all the cousins in 1 block (it may wrap past chair n)
    cout << ans << '\n';
    return 0;
}
