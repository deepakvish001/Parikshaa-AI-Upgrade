#include <bits/stdc++.h>
using namespace std;

int countSpikes(long long k, const vector<long long>& use) {
    int total = use[0], days = 1;
    int spikes = 0;
    for (size_t i = 1; i < use.size(); i++) {
        if ((int)(use[i] * days) > (int)(total + k * days)) {
            spikes++;  // viz: spike
        } else {
            total += use[i], days++;  // viz: keep
        }
    }
    return spikes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> use(n);
    for (auto& v : use) cin >> v;
    cout << countSpikes(k, use) << '\n';
    return 0;
}
