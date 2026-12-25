#include <bits/stdc++.h>
using namespace std;

// blocked has the resting numbers; rs has the random numbers, each below n - blocked.size().
vector<int> pickFree(int n, vector<int> blocked, const vector<int>& rs) {
    int k = n - (int)blocked.size();
    sort(blocked.begin(), blocked.end());
    unordered_set<int> resting(blocked.begin(), blocked.end());
    unordered_map<int, int> standIn;
    int up = k;
    for (int low : blocked) {
        if (low >= k) break;
        while (resting.count(up)) up++;
        standIn[low] = up;  // viz: pair
        up++;
    }
    vector<int> out;
    for (int r : rs) {
        auto it = standIn.find(r);
        out.push_back(it == standIn.end() ? r : it->second);  // viz: draw
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> blocked(m), rs(q);
    for (int& b : blocked) cin >> b;
    for (int& r : rs) cin >> r;
    for (int x : pickFree(n, blocked, rs)) cout << x << ' ';
    cout << '\n';
    return 0;
}
