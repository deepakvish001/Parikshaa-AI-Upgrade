#include <bits/stdc++.h>
using namespace std;

// action i flips the shutter between a[i] and b[i]. Return q numbers.
vector<int> loneRooms(int n, const vector<int>& a, const vector<int>& b) {
    vector<vector<char>> isOpen(n + 1, vector<char>(n + 1, 0));
    vector<int> count_of(n + 1, 0), result;
    int lone = 0;
    for (size_t i = 0; i < a.size(); i++) {
        int u = a[i], v = b[i];
        int change = isOpen[u][v] ? -1 : 1;
        isOpen[u][v] ^= 1;
        isOpen[v][u] ^= 1;
        for (int room : {u, v}) {
            if (count_of[room] == 1) lone--;
            count_of[room] += change;
            if (count_of[room] == 1) lone++;
        }
        result.push_back(lone);  // viz: flip
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(q), b(q);
    for (int i = 0; i < q; i++) cin >> a[i] >> b[i];
    for (int x : loneRooms(n, a, b)) cout << x << ' ';
    cout << '\n';
    return 0;
}
