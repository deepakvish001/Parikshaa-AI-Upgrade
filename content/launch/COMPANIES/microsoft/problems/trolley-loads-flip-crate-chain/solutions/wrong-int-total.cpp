#include <bits/stdc++.h>
using namespace std;

// weight[i], nxt[i] belong to crate i (index 0 unused). Return the crate numbers.
vector<int> flipLoads(int n, long long limit, int head, const vector<int>& weight, const vector<int>& nxt) {
    vector<int> out, load;
    int total = 0;
    int cap = (int)limit;
    for (int node = head; node != 0; node = nxt[node]) {
        load.push_back(node);  // viz: take
        total += weight[node];
        if (total >= cap) {
            while (!load.empty()) {
                out.push_back(load.back());
                load.pop_back();
            }
            total = 0;
        }
    }
    for (int crate : load) out.push_back(crate);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, head;
    long long limit;
    cin >> n >> limit >> head;
    vector<int> weight(n + 1, 0), nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> weight[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int crate : flipLoads(n, limit, head, weight, nxt)) cout << crate << ' ';
    cout << '\n';
    return 0;
}
