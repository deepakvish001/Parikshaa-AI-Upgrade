#include <bits/stdc++.h>
using namespace std;

int bestPacking(int n, int A, int C, const vector<int>& weight, const vector<int>& joy) {
    vector<vector<int>> best(A + 1, vector<int>(C + 1, 0));
    for (int i = 0; i < n; i++) {
        int w = weight[i], j = joy[i];
        for (int a = A; a >= 0; a--) {
            for (int c = C; c >= 0; c--) {
                if (a >= w && best[a - w][c] + j > best[a][c]) best[a][c] = best[a - w][c] + j;
                if (c >= w && best[a][c - w] + j > best[a][c]) best[a][c] = best[a][c - w] + j;
            }
        }
        int now = best[A][C];  // viz: gift
        (void)now;
    }
    return best[A][C];
}

int main() {
    int n, A, C;
    cin >> n >> A >> C;
    vector<int> weight(n), joy(n);
    for (int i = 0; i < n; i++) cin >> weight[i] >> joy[i];
    cout << bestPacking(n, A, C, weight, joy) << '\n';
    return 0;
}
