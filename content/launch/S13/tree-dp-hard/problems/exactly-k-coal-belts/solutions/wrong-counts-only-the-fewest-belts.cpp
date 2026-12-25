#include <bits/stdc++.h>
using namespace std;

// up[i] and tonnes[i] for i = 2..n, sockets[i] for i = 1..n. Return the most tonnes or -1.
long long mostCoal(int n, int k, const vector<int>& up, const vector<int>& sockets, const vector<int>& tonnes) {
    const long long base = 1 << 16;  // one number holds (value, belts): value * base + belts
    vector<int> start(n + 2, 0), filled(n + 2, 0);
    for (int v = 2; v <= n; v++) start[up[v] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    vector<long long> gains(n + 1);
    auto solve = [&](long long price) {
        fill(filled.begin(), filled.end(), 0);
        long long total = 0;
        for (int v = n; v >= 1; v--) {
            int room = sockets[v], many = filled[v];
            if (room == 0) continue;
            long long* mine = gains.data() + start[v];
            if (many >= room) sort(mine, mine + many, greater<long long>());
            long long held = 0, whole = 0;
            for (int j = 0; j < many && j < room; j++) {
                whole += mine[j];
                if (j < room - 1) held += mine[j];
            }
            total += whole;
            if (v > 1) {
                long long gain = (tonnes[v] - price) * base - 1 + held - whole;
                int p = up[v];
                if (gain > 0) gains[start[p] + filled[p]++] = gain;
            }
        }
        return total + 2 * ((base - total % base) % base);
    };
    long long low = -1, high = 1;
    for (int v = 2; v <= n; v++) {
        low -= tonnes[v];
        high = max(high, tonnes[v] + 1LL);
    }
    long long best = solve(low);
    if (best % base < k) return -1;
    while (high - low > 1) {
        long long price = low + (high - low) / 2;
        long long now = solve(price);  // viz: try
        if (now % base >= k) {
            low = price;
            best = now;
        } else {
            high = price;
        }
    }
    return best / base + low * k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> sockets(n + 1), up(n + 1), tonnes(n + 1);
    for (int i = 1; i <= n; i++) cin >> sockets[i];
    for (int i = 2; i <= n; i++) cin >> up[i];
    for (int i = 2; i <= n; i++) cin >> tonnes[i];
    cout << mostCoal(n, k, up, sockets, tonnes) << '\n';
    return 0;
}
