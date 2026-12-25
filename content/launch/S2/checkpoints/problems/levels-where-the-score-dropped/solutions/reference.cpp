#include <bits/stdc++.h>
using namespace std;

pair<int, int> biggestDrop(int n, const vector<int>& score) {
    int drops = 0, best = 0;
    for (int i = 1; i < n; i++) {
        int fall = score[i - 1] - score[i];  // viz: look
        if (fall > 0) {
            drops++;
            if (fall > best) best = fall;
        }
    }
    return {drops, best};
}

int main() {
    int n;
    cin >> n;
    vector<int> score(n);
    for (int& v : score) cin >> v;
    auto [drops, best] = biggestDrop(n, score);
    cout << drops << ' ' << best << '\n';
    return 0;
}
