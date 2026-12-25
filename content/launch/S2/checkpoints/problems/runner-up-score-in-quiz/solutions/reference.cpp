#include <bits/stdc++.h>
using namespace std;

pair<int, int> runnerUp(int n, const vector<int>& score) {
    int top = -1, second = -1, many = 0, topMany = 0;
    for (int i = 0; i < n; i++) {
        int x = score[i];  // viz: look
        if (x > top) {
            second = top; many = topMany;
            top = x; topMany = 1;
        } else if (x == top) {
            topMany++;
        } else if (x > second) {
            second = x; many = 1;
        } else if (x == second) {
            many++;
        }
    }
    if (second == -1) many = 0;
    return {second, many};
}

int main() {
    int n;
    cin >> n;
    vector<int> score(n);
    for (int& v : score) cin >> v;
    auto [second, many] = runnerUp(n, score);
    cout << second << ' ' << many << '\n';
    return 0;
}
