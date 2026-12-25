#include <bits/stdc++.h>
using namespace std;

// Return the number of deploys that get no blame.
int safeDeploys(const vector<int>& deploys, const vector<int>& alerts, int w) {
    int quiet = 0;
    size_t j = 0;
    for (size_t i = 0; i < deploys.size(); i++) {
        int d = deploys[i];  // viz: quiet
        while (j < alerts.size() && alerts[j] < d) j++;
        bool loud = j < alerts.size() && alerts[j] - d <= w && (i + 1 == deploys.size() || alerts[j] < deploys[i + 1]);
        if (!loud) quiet++;
    }
    return quiet;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, w;
    cin >> n >> m >> w;
    vector<int> deploys(n), alerts(m);
    for (int& x : deploys) cin >> x;
    for (int& x : alerts) cin >> x;
    cout << safeDeploys(deploys, alerts, w) << '\n';
    return 0;
}
