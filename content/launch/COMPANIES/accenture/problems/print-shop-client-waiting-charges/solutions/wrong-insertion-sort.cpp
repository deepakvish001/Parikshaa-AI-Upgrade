#include <bits/stdc++.h>
using namespace std;

// rate[1..n]; file j belongs to client[j] and takes minutes[j]. Return the total and fill order.
long long pressOrder(int n, int s, const vector<int>& rate, const vector<int>& client, const vector<int>& minutes, vector<int>& order) {
    vector<long long> need(n + 1, s);
    for (size_t j = 0; j < client.size(); j++) need[client[j]] += minutes[j];  // viz: file
    order.resize(n);
    for (int i = 0; i < n; i++) order[i] = i + 1;
    for (int i = 1; i < n; i++) {  // insertion sort: quadratic
        int x = order[i], j = i - 1;
        while (j >= 0) {
            long long left = need[x] * rate[order[j]], right = need[order[j]] * rate[x];
            if (!(left != right ? left < right : x < order[j])) break;
            order[j + 1] = order[j];
            j--;
        }
        order[j + 1] = x;
    }
    long long clock = 0, total = 0;
    for (int c : order) {
        clock += need[c];
        total += rate[c] * clock;  // viz: pay
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    cin >> n >> m >> s;
    vector<int> rate(n + 1, 0), client(m), minutes(m), order;
    for (int i = 1; i <= n; i++) cin >> rate[i];
    for (int j = 0; j < m; j++) cin >> client[j] >> minutes[j];
    long long total = pressOrder(n, s, rate, client, minutes, order);
    cout << total << '\n';
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
