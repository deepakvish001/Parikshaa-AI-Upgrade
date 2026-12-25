#include <bits/stdc++.h>
using namespace std;

// lists[i] is the sorted list of postman i. Return the smallest code in all lists, or -1.
int commonVillage(int r, int c, const vector<vector<int>>& lists) {
    vector<int> at(r, 0);
    for (int x : lists[0]) {
        bool everywhere = true;
        for (int i = 1; i < r; i++) {
            const vector<int>& row = lists[i];
            while (at[i] < c && row[at[i]] < x) at[i]++;
            if (at[i] == c) return -1;
            if (row[at[i]] != x) {
                everywhere = false;
                break;
            }
        }
        if (everywhere) {  // viz: try
            return x;  // viz: done
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> lists(r, vector<int>(c));
    for (auto& row : lists)
        for (int& x : row) cin >> x;
    cout << commonVillage(r, c, lists) << '\n';
    return 0;
}
