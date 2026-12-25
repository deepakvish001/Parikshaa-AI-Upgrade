#include <bits/stdc++.h>
using namespace std;

// ahead[i] is the student in front of student i (ahead[0] is not used). Return the number, or -1.
int fromBack(const vector<int>& ahead, int x, int k) {
    vector<int> behind(ahead.size(), 0);
    for (int i = 1; i < (int)ahead.size(); i++)
        if (ahead[i]) behind[ahead[i]] = i;
    int at = x;
    while (behind[at]) {
        at = behind[at];  // viz: back
    }
    for (int steps = k - 1; steps && at; steps--) {
        at = ahead[at];  // viz: front
    }
    return at ? at : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x, k;
    cin >> n >> x >> k;
    vector<int> ahead(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> ahead[i];
    cout << fromBack(ahead, x, k) << '\n';
    return 0;
}
