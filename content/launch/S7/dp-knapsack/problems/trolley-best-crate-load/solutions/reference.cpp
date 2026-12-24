#include <bits/stdc++.h>
using namespace std;

int bestLoad(int n, int W, const vector<int>& weight, const vector<int>& price) {
    vector<int> best(W + 1, 0);
    for (int i = 0; i < n; i++) {
        for (int room = W; room >= weight[i]; room--) {
            if (best[room - weight[i]] + price[i] > best[room]) best[room] = best[room - weight[i]] + price[i];
        }
        int top = best[W];  // viz: crate
        (void)top;
    }
    return best[W];
}

int main() {
    int n, W;
    cin >> n >> W;
    vector<int> weight(n), price(n);
    for (int i = 0; i < n; i++) cin >> weight[i] >> price[i];
    cout << bestLoad(n, W, weight, price) << '\n';
    return 0;
}
