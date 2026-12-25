#include <bits/stdc++.h>
using namespace std;

// Each lane is {u, v, r}. Return a string of n characters, '0' or '1'.
string flipJunctions(int n, const vector<array<int, 3>>& lanes) {
    int m = lanes.size();
    vector<int> head(n + 1, -1), nxt(m), num(n + 1, 0), low(n + 1, 0), comp(n + 1, 0), mark(n + 1, 0);
    for (int e = 0; e < m; e++) {
        nxt[e] = head[lanes[e][0]];
        head[lanes[e][0]] = e;
    }
    vector<int> stack, call;
    int timer = 0, groups = 0;
    for (int start = 1; start <= n; start++) {
        if (num[start]) continue;
        num[start] = low[start] = ++timer;
        stack.push_back(start);
        call.push_back(start);
        while (!call.empty()) {
            int at = call.back();
            int e = head[at];
            if (e != -1) {
                head[at] = nxt[e];
                int to = lanes[e][1];
                if (!num[to]) {
                    num[to] = low[to] = ++timer;
                    mark[to] = mark[at] ^ lanes[e][2];
                    stack.push_back(to);
                    call.push_back(to);
                } else if (!comp[to]) {
                    low[at] = min(low[at], num[to]);
                }
            } else {
                call.pop_back();  // viz: done
                if (!call.empty()) low[call.back()] = min(low[call.back()], low[at]);
                if (low[at] == num[at]) {
                    groups++;
                    while (true) {
                        int x = stack.back();
                        stack.pop_back();
                        comp[x] = groups;
                        if (x == at) break;
                    }
                }
            }
        }
    }
    vector<char> flips(groups + 1, 0);
    for (const auto& lane : lanes) {
        int u = lane[0], v = lane[1], r = lane[2];
        if (u != v && comp[u] == comp[v] && (mark[u] ^ r) != mark[v]) flips[comp[u]] = 1;
    }
    string answer(n, '0');
    for (int x = 1; x <= n; x++)
        if (flips[comp[x]]) answer[x - 1] = '1';
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> lanes(m);
    for (auto& lane : lanes) cin >> lane[0] >> lane[1] >> lane[2];
    cout << flipJunctions(n, lanes) << '\n';
    return 0;
}
