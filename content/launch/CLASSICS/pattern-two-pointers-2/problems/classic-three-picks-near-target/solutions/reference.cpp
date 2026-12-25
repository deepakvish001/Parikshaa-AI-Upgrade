#include <bits/stdc++.h>
using namespace std;

// Return the total of three different players that is closest to target.
long long closestTotal(vector<int> score, long long target) {
    sort(score.begin(), score.end());
    int n = score.size();
    long long best = (long long)score[0] + score[1] + score[2];
    for (int i = 0; i < n - 2; i++) {
        int lo = i + 1, hi = n - 1;
        while (lo < hi) {
            long long total = (long long)score[i] + score[lo] + score[hi];  // viz: try
            long long d = llabs(total - target), far = llabs(best - target);
            if (d < far || (d == far && total < best)) best = total;
            if (total < target) lo++;
            else hi--;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    cin >> n >> target;
    vector<int> score(n);
    for (int& x : score) cin >> x;
    cout << closestTotal(score, target) << '\n';
    return 0;
}
