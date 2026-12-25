#include <bits/stdc++.h>
using namespace std;

// up[i] for i = 2..n and worth[i] for i = 1..n (index 0 is not used). Return the n answers.
vector<long long> bestPlans(int n, int ropes, const vector<int>& up, const vector<long long>& worth) {
    // below: best plan of v's own side with one rope less. beyond: the same for the parent's side.
    vector<long long> below(n + 1, 0), beyond(n + 1, 0), answer(n, 0);
    int levels = min(ropes, 10);
    for (int level = 0; level <= levels; level++) {
        vector<long long> total = worth, first(n + 1, 0), second(n + 1, 0);
        vector<long long> nowBelow(n + 1, 0), nowBeyond(n + 1, 0);
        vector<int> who(n + 1, 0);
        for (int v = n; v >= 1; v--) {
            long long now = total[v] + first[v];
            nowBelow[v] = now;  // viz: up
            int p = up[v];
            long long extra = now - below[v];
            total[p] += below[v];
            if (extra > first[p]) {
                second[p] = first[p];
                first[p] = extra;
                who[p] = v;
            } else if (extra > second[p]) {
                second[p] = extra;
            }
        }
        for (int v = 2; v <= n; v++) {
            int p = up[v];
            long long now = total[p] - below[v] + (who[p] == v ? second[p] : first[p]);
            nowBeyond[v] = now;
            long long extra = now - beyond[v];
            total[v] += beyond[v];
            if (extra > first[v]) {
                second[v] = first[v];
                first[v] = extra;
                who[v] = 0;
            } else if (extra > second[v]) {
                second[v] = extra;
            }
        }
        below = nowBelow;
        beyond = nowBeyond;
        for (int v = 1; v <= n; v++) answer[v - 1] = total[v] + first[v];
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, ropes;
    cin >> n >> ropes;
    vector<long long> worth(n + 1, 0);
    vector<int> up(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> worth[i];
    for (int i = 2; i <= n; i++) cin >> up[i];
    vector<long long> answer = bestPlans(n, ropes, up, worth);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
