#include <bits/stdc++.h>
using namespace std;

int longestClimb(const vector<int>& score, int G, int D) {
    int n = score.size(), size = 1;
    while (size <= *max_element(score.begin(), score.end())) size *= 2;
    vector<int> tree(2 * size, 0), best(n, 0);
    int longest = 0;
    for (int i = 0; i < n; i++) {
        if (i >= G)
            for (int at = size + score[i - G]; at && tree[at] < best[i - G]; at /= 2) tree[at] = best[i - G];
        int found = 0;
        for (int lo = size + max(0, score[i] - D), hi = size + score[i] + 1; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) found = max(found, tree[lo++]);
            if (hi & 1) found = max(found, tree[--hi]);
        }
        best[i] = found + 1;
        longest = max(longest, best[i]);  // viz: match
    }
    return longest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, G, D;
    cin >> n >> G >> D;
    vector<int> score(n);
    for (int& x : score) cin >> x;
    cout << longestClimb(score, G, D) << '\n';
    return 0;
}
