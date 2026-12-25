#include <bits/stdc++.h>
using namespace std;

typedef vector<pair<int, int>> Pairs;

// pairs around one centre: (left, right), (left + 1, right - 1), ...
void nest(Pairs& p, int left, int right, int howMany) {
    for (int i = 0; i < howMany; i++) p.push_back({left + i, right - i});
}

Pairs allPairs(int n) {
    if (n == 1) return {{1, 2}};
    if (n == 2) return {{1, 3}, {4, 5}};
    if (n == 3) return {{1, 4}, {3, 5}, {6, 7}};
    if (n == 4) return {{1, 5}, {2, 4}, {3, 6}, {7, 8}};
    if (n == 5) return {{1, 6}, {2, 4}, {3, 7}, {5, 8}, {9, 10}};
    int s = (n + 1) / 4;
    Pairs p;
    if (n % 4 == 0) {
        p = {{s - 1, 3 * s}, {s, s + 1}, {2 * s, 4 * s - 1}, {2 * s + 1, 6 * s}};
        nest(p, 4 * s, 8 * s, 2 * s);
        nest(p, 1, 4 * s - 2, s - 2);
        nest(p, s + 2, 3 * s - 1, s - 2);
    } else if (n % 4 == 1) {
        p = {{s + 1, s + 2}, {2 * s + 1, 6 * s + 2}, {2 * s + 2, 4 * s + 1}};
        nest(p, 4 * s + 2, 8 * s + 2, 2 * s);
        nest(p, 1, 4 * s, s);
        nest(p, s + 3, 3 * s, s - 2);
    } else if (n % 4 == 2) {
        p = {{2 * s + 1, 6 * s + 2}, {4 * s + 2, 6 * s + 3}, {4 * s + 3, 8 * s + 5}, {7 * s + 3, 7 * s + 4}};
        nest(p, 1, 4 * s + 1, 2 * s);
        nest(p, 4 * s + 4, 8 * s + 3, s - 1);
        nest(p, 5 * s + 3, 7 * s + 2, s - 1);
    } else {
        p = {{s - 1, 3 * s}, {s, s + 1}, {2 * s, 4 * s - 1}, {2 * s + 1, 6 * s - 1}, {4 * s, 8 * s - 1}};
        nest(p, 4 * s + 1, 8 * s - 3, 2 * s - 2);
        nest(p, 1, 4 * s - 2, s - 2);
        nest(p, s + 2, 3 * s - 1, s - 2);
    }
    return p;
}

// g[i] is the distance of pair i, for i = 1..n (g[0] is not used). Return the shelf.
vector<int> twinShelf(int n, const vector<int>& g) {
    vector<int> pairOf(n + 1, 0);
    for (int i = 1; i <= n; i++) pairOf[g[i]] = i;
    int length = n % 4 < 2 ? 2 * n : 2 * n + 1;
    vector<int> shelf(length, 0);
    for (auto [a, b] : allPairs(n)) {
        shelf[a - 1] = shelf[b - 1] = pairOf[b - a];  // viz: place
    }
    return shelf;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> g(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> g[i];
    vector<int> shelf = twinShelf(n, g);
    cout << shelf.size() << '\n';
    for (int v : shelf) cout << v << ' ';
    cout << '\n';
    return 0;
}
