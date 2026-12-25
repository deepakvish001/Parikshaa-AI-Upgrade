#include <bits/stdc++.h>
using namespace std;

// left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps.
int longestZigzag(int n, const vector<int>& left, const vector<int>& right) {
    vector<int> came(n + 1, 0), run(n + 1, 0), order = {1};
    int best = 0;
    for (size_t i = 0; i < order.size(); i++) {
        int node = order[i];
        for (int side = 1; side <= 2; side++) {
            int child = side == 1 ? left[node] : right[node];
            if (child) {
                came[child] = side;
                run[child] = came[node] == side ? 1 : run[node] + 1;  // viz: step
                if (run[child] > best) best = run[child];
                order.push_back(child);
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    cout << longestZigzag(n, left, right) << '\n';
    return 0;
}
