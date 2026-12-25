#include <bits/stdc++.h>
using namespace std;

// up[i] for i = 2..n; busy and has are strings, character 0 is office 1.
int newMachines(int n, int r, const vector<int>& up, const string& busy, const string& has) {
    const int FAR = 1000000000;
    vector<int> wait(n + 1, -FAR), near(n + 1, FAR);
    for (int i = 1; i <= n; i++) {
        if (busy[i - 1] == '1') wait[i] = 0;
        if (has[i - 1] == '1') near[i] = 0;
    }
    int total = 0;
    for (int v = n; v >= 1; v--) {
        if ((long long)wait[v] + near[v] <= r) wait[v] = -FAR;  // viz: office
        if (wait[v] == r || (v == 1 && wait[v] >= 0)) {
            total++;
            near[v] = 0;
            wait[v] = -FAR;
        }
        if (v > 1) {
            int p = up[v];
            wait[p] = std::max(wait[p], wait[v] + 1);
            near[p] = std::min(near[p], near[v] + 1);
        }
    }
    return total;
}

int main() {
    int n, r;
    cin >> n >> r;
    vector<int> up(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> up[i];
    string busy, has;
    cin >> busy >> has;
    cout << newMachines(n, r, up, busy, has) << '\n';
    return 0;
}
