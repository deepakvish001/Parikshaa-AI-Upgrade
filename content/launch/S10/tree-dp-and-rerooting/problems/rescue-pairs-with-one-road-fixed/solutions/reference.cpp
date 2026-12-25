#include <bits/stdc++.h>
using namespace std;

// Road i joins u[i] and v[i], strength w[i]. Return n - 1 answers.
vector<long long> bestWithRoad(int n, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    vector<int> head(n + 1, -1), nxt(2 * n), par(n + 1, 0), road(n + 1, -1), order = {1};
    for (int i = 0; i < n - 1; i++) {
        nxt[2 * i] = head[u[i]];
        head[u[i]] = 2 * i;
        nxt[2 * i + 1] = head[v[i]];
        head[v[i]] = 2 * i + 1;
    }
    for (int k = 0; k < (int)order.size(); k++) {
        int x = order[k];
        for (int a = head[x]; a >= 0; a = nxt[a]) {
            int i = a / 2;
            int y = a % 2 ? u[i] : v[i];
            if (y != par[x]) {
                par[y] = x;
                road[y] = i;
                order.push_back(y);
            }
        }
    }
    vector<long long> fre(n + 1), full(n + 1), top(n + 1), second(n + 1), gain(n + 1);
    for (int k = n - 1; k > 0; k--) {
        int x = order[k], p = par[x];
        full[x] = fre[x] + top[x];
        gain[x] = w[road[x]] + fre[x] - full[x];
        fre[p] += full[x];
        if (gain[x] > top[p]) {
            second[p] = top[p];
            top[p] = gain[x];
        } else if (gain[x] > second[p]) {
            second[p] = gain[x];
        }
    }
    vector<long long> above(n + 1), aboveGain(n + 1), answers(n - 1);
    for (int k = 1; k < n; k++) {
        int x = order[k], p = par[x];
        long long rest = fre[p] + above[p] - full[x];
        long long other = gain[x] == top[p] ? second[p] : top[p];
        above[x] = rest + ::max(other, aboveGain[p]);
        aboveGain[x] = w[road[x]] + rest - above[x];
        answers[road[x]] = w[road[x]] + fre[x] + rest;  // viz: road
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n - 1), v(n - 1), w(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    vector<long long> answers = bestWithRoad(n, u, v, w);
    for (int i = 0; i < n - 1; i++) cout << answers[i] << (i + 2 < n ? ' ' : '\n');
    return 0;
}
