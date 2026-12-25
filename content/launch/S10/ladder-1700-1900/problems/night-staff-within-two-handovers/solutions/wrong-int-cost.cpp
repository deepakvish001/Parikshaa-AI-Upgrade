#include <bits/stdc++.h>
using namespace std;

// nxt[i] and cost[i] belong to tower i (index 0 is unused).
long long cheapestStaff(int n, const vector<int>& nxt, const vector<long long>& cost) {
    const long long FAR = 1LL << 60;
    vector<int> waiting(n + 1, 0), ready;
    for (int i = 1; i <= n; i++) waiting[nxt[i]]++;
    vector<array<long long, 3>> own(n + 1);
    for (int i = 1; i <= n; i++) {
        own[i] = {cost[i], 0, 0};
        if (!waiting[i]) ready.push_back(i);
    }
    for (size_t k = 0; k < ready.size(); k++) {
        int u = ready[k], p = nxt[u];
        auto [a, b, c] = own[u];
        own[p][0] += std::min(a, b);
        own[p][1] += std::min(a, c);
        own[p][2] += a;  // viz: up
        if (--waiting[p] == 0) ready.push_back(p);
    }
    long long total = 0;
    for (int start = 1; start <= n; start++) {
        if (!waiting[start]) continue;
        vector<int> loop;
        for (int x = start; waiting[x]; x = nxt[x]) {
            waiting[x] = 0;
            loop.push_back(x);
        }
        auto first = own[loop[0]];
        long long best = loop.size() == 1 ? first[0] : FAR;
        if (loop.size() > 1) {
            for (int s = 0; s < 3; s++) {
                auto [a, b, c] = own[loop.back()];
                if (s != 0) b = FAR;
                if (s != 1) c = FAR;
                for (int i = (int)loop.size() - 2; i > 0; i--) {
                    auto [x0, x1, x2] = own[loop[i]];
                    long long na = x0 + std::min({a, b, c}), nb = x1 + a, nc = x2 + b;
                    a = na;
                    b = nb;
                    c = nc;
                }
                long long tail = s == 0 ? std::min({a, b, c}) : s == 1 ? a : b;
                best = std::min(best, first[s] + tail);
            }
        }
        total = (int)(total + best);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> nxt(n + 1, 0);
    vector<long long> cost(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int i = 1; i <= n; i++) cin >> cost[i];
    cout << cheapestStaff(n, nxt, cost) << '\n';
    return 0;
}
