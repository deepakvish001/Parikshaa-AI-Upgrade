#include <bits/stdc++.h>
using namespace std;

// to[i] for i = 1..n. Return the largest number of transformers on loops.
int mostOnLoops(int n, int k, const vector<int>& to) {
    vector<int> waiting(n + 1, 0), down(n + 1, 0), order, chains;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order.push_back(i);
    for (size_t head = 0; head < order.size(); head++) {
        int w = to[order[head]];
        if (--waiting[w] == 0) order.push_back(w);
    }
    vector<char> outside(n + 1, 0);
    for (int v : order) outside[v] = 1;
    for (int v : order) {
        int length = down[v] + 1;  // viz: chain
        int w = to[v];
        if (outside[w] && length > down[w]) {
            if (down[w]) chains.push_back(down[w]);
            down[w] = length;
        } else {
            chains.push_back(length);
        }
    }
    sort(chains.rbegin(), chains.rend());
    int total = n - (int)order.size();
    for (int i = 0; i < (int)chains.size() && i < k; i++) total += chains[i];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    cout << mostOnLoops(n, k, to) << '\n';
    return 0;
}
