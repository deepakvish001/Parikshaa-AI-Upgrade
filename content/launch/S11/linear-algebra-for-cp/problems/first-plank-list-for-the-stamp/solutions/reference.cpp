#include <bits/stdc++.h>
using namespace std;

vector<int> firstPlankList(const vector<int>& marks, int target) {
    int basis[30] = {0};
    int stamp[30] = {0};
    int n = marks.size();
    for (int i = 1; i <= n; i++) {
        int v = marks[i - 1], at = i;
        while (v) {
            int b = 31 - __builtin_clz(v);
            if (stamp[b] < at) {
                swap(basis[b], v);
                swap(stamp[b], at);
                if (!at) break;
            }
            v ^= basis[b];  // viz: insert
        }
    }
    auto reachable = [&](int x, int after) {
        while (x) {
            int b = 31 - __builtin_clz(x);
            if (stamp[b] <= after) return false;
            x ^= basis[b];
        }
        return true;
    };
    if (!reachable(target, 0)) return {-1};
    vector<int> chosen;
    int rest = target;
    for (int i = 1; i <= n && rest; i++) {
        if (reachable(rest ^ marks[i - 1], i)) {
            chosen.push_back(i);
            rest ^= marks[i - 1];
        }
        int now = rest;  // viz: decide
        (void)now;
    }
    return chosen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, target;
    cin >> n >> target;
    vector<int> marks(n);
    for (int& x : marks) cin >> x;
    vector<int> answer = firstPlankList(marks, target);
    if (answer.size() == 1 && answer[0] == -1) {
        cout << -1 << '\n';
    } else {
        cout << answer.size();
        for (int x : answer) cout << ' ' << x;
        cout << '\n';
    }
    return 0;
}
