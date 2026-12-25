#include <bits/stdc++.h>
using namespace std;

static int find_root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}
// bookings holds {phone, card}. Return {customers, most bookings}.
pair<int, int> countCustomers(int n, const vector<pair<int, int>>& bookings) {
    const int SHIFT = 200000;
    vector<int> parent(2 * SHIFT + 1), total(2 * SHIFT + 1, 0);
    for (int i = 0; i <= 2 * SHIFT; i++) parent[i] = i;
    for (auto& [p, c] : bookings) {
        int a = find_root(parent, p), b = find_root(parent, SHIFT + c);
        if (a != b) parent[a] = b;
    }
    int people = 0, most = 0;
    for (auto& booking : bookings) {
        int root = find_root(parent, booking.first);
        if (total[root] == 0) people++;
        total[root]++;  // viz: count
        most = std::max(most, total[root]);
    }
    return {people, most};
}

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> bookings(n);
    for (auto& b : bookings) cin >> b.first >> b.second;
    auto [people, most] = countCustomers(n, bookings);
    cout << people << ' ' << most << '\n';
    return 0;
}
