#include <bits/stdc++.h>
using namespace std;

// inviter[i] for i = 2..n, joy[i] for i = 1..n.
long long bestStage(int n, const vector<int>& inviter, const vector<int>& joy) {
    vector<long long> sit(joy.begin(), joy.end()), stand(n + 1, 0);
    for (int g = n; g >= 2; g--) {
        int p = inviter[g];
        sit[p] += stand[g];
        stand[p] += max(sit[g], stand[g]);  // viz: merge
    }
    return max(sit[1], stand[1]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> joy(n + 1, 0), inviter(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> joy[i];
    for (int i = 2; i <= n; i++) cin >> inviter[i];
    cout << bestStage(n, inviter, joy) << '\n';
    return 0;
}
