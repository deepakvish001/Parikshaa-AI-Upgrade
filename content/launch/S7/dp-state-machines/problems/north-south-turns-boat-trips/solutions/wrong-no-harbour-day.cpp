#include <bits/stdc++.h>
using namespace std;

long long bestSeasonCatch(int n, int k, const vector<int>& north, const vector<int>& south) {
    const long long NONE = -1000000000000LL;
    vector<long long> home(k + 1, NONE), sea(k + 1, NONE);
    home[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int j = k; j >= 1; j--) {
            long long gain = j % 2 == 1 ? north[i] : south[i];
            long long old = sea[j];
            sea[j] = max({old, home[j - 1], j >= 2 ? sea[j - 1] : NONE}) + gain;
            home[j] = max(home[j], old);  // viz: trip
        }
    }
    return max(*max_element(home.begin(), home.end()), *max_element(sea.begin(), sea.end()));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> north(n), south(n);
    for (int& v : north) cin >> v;
    for (int& v : south) cin >> v;
    cout << bestSeasonCatch(n, k, north, south) << '\n';
    return 0;
}
