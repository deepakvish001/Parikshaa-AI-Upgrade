#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long answer = 0;   // TODO: the number of different ORs over all stretches a[l..r]
    cout << answer << '\n';
    return 0;
}
