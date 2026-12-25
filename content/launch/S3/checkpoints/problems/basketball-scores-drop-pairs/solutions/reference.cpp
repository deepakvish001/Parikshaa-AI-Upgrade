#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs i < j with score[i] - score[j] == k.
long long countDrops(int n, int k, const vector<int>& score) {
    map<long long, int> seen;
    long long total = 0;
    for (int j = 0; j < n; j++) {
        auto it = seen.find((long long)score[j] + k);
        if (it != seen.end()) total += it->second;  // viz: match
        seen[score[j]]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> score(n);
    for (int& v : score) cin >> v;
    cout << countDrops(n, k, score) << '\n';
    return 0;
}
