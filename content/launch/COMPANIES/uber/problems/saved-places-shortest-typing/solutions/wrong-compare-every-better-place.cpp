#include <bits/stdc++.h>
using namespace std;

// Compares every place with every better one: O(n^2) pairs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<int, string>> place(n);
    for (auto& [score, name] : place) {
        cin >> name >> score;
        score = -score;
    }
    vector<int> order(n), answer(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return place[i] < place[j]; });
    vector<string> sorted;
    for (int i : order) sorted.push_back(place[i].second);
    for (int r = 0; r < n; r++) {
        const string& name = sorted[r];
        int m = name.size();
        vector<int> common(m + 1, 0);
        for (int q = 0; q < r; q++) {
            const string& other = sorted[q];
            int l = 0, end = min(m, (int)other.size());
            while (l < end && other[l] == name[l]) l++;
            common[l]++;
        }
        int better = 0, best = 0;
        for (int l = m; l >= 0; l--) {
            better += common[l];
            if (better >= k) {
                best = l < m ? l + 1 : -1;
                break;
            }
        }
        answer[order[r]] = best;
    }
    for (int x : answer) cout << x << ' ';
    cout << '\n';
}
