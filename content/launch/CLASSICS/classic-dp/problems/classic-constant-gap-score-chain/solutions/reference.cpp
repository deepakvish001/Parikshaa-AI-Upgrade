#include <bits/stdc++.h>
using namespace std;

// Return the largest number of picked matches.
int longestChain(const vector<int>& scores, int d) {
    map<long long, int> length;
    int best = 0;
    for (int x : scores) {
        auto it = length.find((long long)x - d);
        int now = it == length.end() ? 1 : it->second + 1;
        length[x] = now;  // viz: put
        if (now > best) best = now;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> scores(n);
    for (int& x : scores) cin >> x;
    cout << longestChain(scores, d) << '\n';
    return 0;
}
