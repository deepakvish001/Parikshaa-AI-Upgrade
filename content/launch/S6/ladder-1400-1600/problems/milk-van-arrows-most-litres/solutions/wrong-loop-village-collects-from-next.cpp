#include <bits/stdc++.h>
using namespace std;

// nxt[i] and milk[i] belong to village i, for i = 1..n. Return {village, litres}.
pair<int, long long> bestStart(int n, const vector<int>& nxt, const vector<long long>& milk) {
    vector<int> into(n + 1, 0), order;
    for (int i = 1; i <= n; i++) into[nxt[i]]++;
    for (int i = 1; i <= n; i++)
        if (into[i] == 0) order.push_back(i);
    for (size_t k = 0; k < order.size(); k++) {
        int b = nxt[order[k]];
        if (--into[b] == 0) order.push_back(b);
    }
    vector<long long> total(n + 1, 0);
    for (int s = 1; s <= n; s++) {
        if (into[s] <= 0) continue;
        vector<int> loop;
        long long whole = 0;
        int at = s;
        while (into[at] > 0) {
            into[at] = 0;
            loop.push_back(at);
            whole += milk[at];
            at = nxt[at];
        }
        for (int v : loop) total[v] = milk[v] + milk[nxt[v]];
    }
    for (int k = (int)order.size() - 1; k >= 0; k--) {
        int a = order[k];
        total[a] = milk[a] + total[nxt[a]];  // viz: tail
    }
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (total[i] > total[best]) best = i;
    return {best, total[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> nxt(n + 1, 0);
    vector<long long> milk(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int i = 1; i <= n; i++) cin >> milk[i];
    auto [village, litres] = bestStart(n, nxt, milk);
    cout << village << ' ' << litres << '\n';
    return 0;
}
