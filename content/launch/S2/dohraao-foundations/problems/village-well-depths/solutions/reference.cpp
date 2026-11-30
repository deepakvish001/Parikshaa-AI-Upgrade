#include <bits/stdc++.h>
using namespace std;

const int MAX_DEPTH = 1000000;
// cnt[v]: how many wells of depth v we have already walked past in this test.
int cnt[MAX_DEPTH + 1];

long long countPairs(const vector<int> &depths, long long d) {
    long long ans = 0;
    for (size_t k = 0; k < depths.size(); k++) {
        int x = depths[k];
        long long need = d - x;  // the partner depth that makes x + need == d
        long long found = 0;
        if (need >= 0 && need <= MAX_DEPTH) {
            found = cnt[need];  // only earlier wells are in cnt, so i < j and no well pairs with itself
        }
        ans += found;
        cnt[x] += 1;  // viz: add
    }
    // Reset only the boxes this test touched, so the next test starts clean.
    for (int x : depths) cnt[x] = 0;
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long d;
        cin >> n >> d;
        vector<int> depths(n);
        for (int k = 0; k < n; k++) cin >> depths[k];
        out += to_string(countPairs(depths, d));
        out += '\n';
    }
    cout << out;
    return 0;
}
