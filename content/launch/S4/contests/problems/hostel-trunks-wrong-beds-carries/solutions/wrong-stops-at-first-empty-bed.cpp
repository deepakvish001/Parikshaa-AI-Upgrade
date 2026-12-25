#include <bits/stdc++.h>
using namespace std;

// t[i] is the owner of the trunk under bed i (1..n), 0 if none. t[0] is not used.
int fewestCarries(int n, const vector<int>& t) {
    vector<char> seen(n + 1, 0);
    int carries = 0;
    for (int bed = 1; bed <= n; bed++) {
        if (t[bed] != 0 && t[bed] != bed) carries++;
    }
    for (int bed = 1; bed <= n; bed++) {
        if (t[bed] == 0) break;
        int at = bed;
        while (at != 0 && !seen[at] && t[at] != at) {
            seen[at] = 1;  // viz: step
            at = t[at];
            if (at == bed) carries++;
        }
    }
    return carries;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> t[i];
    cout << fewestCarries(n, t) << '\n';
    return 0;
}
