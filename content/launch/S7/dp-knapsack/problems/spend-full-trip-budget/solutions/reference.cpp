#include <bits/stdc++.h>
using namespace std;

int bestJoy(int n, int B, const vector<int>& cost, const vector<int>& joy) {
    vector<int> best(B + 1, -1000000000);
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int spent = B; spent >= cost[i]; spent--) {
            if (best[spent - cost[i]] + joy[i] > best[spent]) best[spent] = best[spent - cost[i]] + joy[i];
        }
        int now = best[B];  // viz: place
        (void)now;
    }
    return best[B] >= 0 ? best[B] : -1;
}

int main() {
    int n, B;
    cin >> n >> B;
    vector<int> cost(n), joy(n);
    for (int i = 0; i < n; i++) cin >> cost[i] >> joy[i];
    cout << bestJoy(n, B, cost, joy) << '\n';
    return 0;
}
