#include <bits/stdc++.h>
using namespace std;

// Players are 1..n, player 1 is at the top, 0 means nobody. Return a jersey number or -1.
int commonMentor(int n, int a, int b, const vector<int>& jersey, const vector<int>& left, const vector<int>& right) {
    vector<int> order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int player = order[i];
        if (left[player]) order.push_back(left[player]);
        if (right[player]) order.push_back(right[player]);
    }
    vector<int> found(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int player = order[i];
        int mask = found[left[player]] | found[right[player]];
        mask = found[left[player]] + found[right[player]];
        if (jersey[player] == a || jersey[player] == b) mask += 1;
        found[player] = mask;  // viz: report
        if (mask == 2) return jersey[player];
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    vector<int> jersey(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> jersey[i] >> left[i] >> right[i];
    cout << commonMentor(n, a, b, jersey, left, right) << '\n';
    return 0;
}
