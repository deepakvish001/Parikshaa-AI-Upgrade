#include <bits/stdc++.h>
using namespace std;

int bestJoy(int n, int b, int v, const vector<int>& cost, const vector<int>& joy) {
    vector<int> plain(b + 1, 0), used(b + 1, 0);
    for (int i = 0; i < n; i++) {
        int c = cost[i], j = joy[i];
        for (int money = b; money >= 0; money--) {
            int top = used[money];
            if (c <= v && plain[money] + j > top) top = plain[money] + j;
            if (c <= money) {
                if (used[money - c] + j > top) top = used[money - c] + j;
                if (plain[money - c] + j > plain[money]) plain[money] = plain[money - c] + j;
            }
            used[money] = top;
        }  // viz: activity
    }
    return plain[b] > used[b] ? plain[b] : used[b];
}

int main() {
    int n, b, v;
    cin >> n >> b >> v;
    vector<int> cost(n), joy(n);
    for (int i = 0; i < n; i++) cin >> cost[i] >> joy[i];
    cout << bestJoy(n, b, v, cost, joy) << '\n';
    return 0;
}
