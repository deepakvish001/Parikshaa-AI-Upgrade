#include <bits/stdc++.h>
using namespace std;

// left[i] and right[i] are the juniors of student i, 0 for none.
bool isComplete(int n, const vector<int>& left, const vector<int>& right) {
    vector<int> order = {1};
    bool gap = false;
    for (size_t i = 0; i < order.size(); i++) {
        int node = order[i];
        for (int child : {left[node], right[node]}) {
            if (child == 0) {  // viz: look
                gap = true;
            } else if (gap) {
                return false;
            } else {
                order.push_back(child);
            }
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    cout << (isComplete(n, left, right) ? "YES" : "NO") << '\n';
    return 0;
}
