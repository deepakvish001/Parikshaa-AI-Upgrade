#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> racks;
int usedCalls = 0;

int ask(int i, int j) {
    if (++usedCalls > 2500) {
        cout << "Too many questions" << endl;
        exit(0);
    }
    if (i < 1 || i > (int)racks.size() || j < 1 || j > (int)racks[i - 1].size()) {
        cout << "No such tag" << endl;
        exit(0);
    }
    return racks[i - 1][j - 1];
}

// Return the k-th cheapest price. ask(i, j) reads the j-th price of rack i.
int findPrice(int m, int k, const vector<int>& size) {
    vector<int> start(m, 0), seenAt(m, -1), seen(m, 0);
    int step = 1 << 20;
    while (true) {
        int live = 0;
        for (int i = 0; i < m; i++) live += start[i] < size[i];
        int share = std::max(1, k / live);
        while (step > share) step /= 2;
        int best = 0, chosen = -1, last = 0;
        for (int i = 0; i < m; i++) {
            if (start[i] >= size[i]) continue;
            int j = std::min(start[i] + step, size[i]) - 1;
            if (seenAt[i] != j) {
                seenAt[i] = j;
                seen[i] = ask(i + 1, j + 1);
            }
            if (chosen < 0 || seen[i] < best) best = seen[i], chosen = i, last = j;
        }
        int gone = last - start[chosen] + 1;
        if (gone >= k) return best;
        k -= gone;  // viz: drop
        start[chosen] = last + 1;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    racks.resize(m);
    vector<int> size(m);
    for (int i = 0; i < m; i++) {
        cin >> size[i];
        racks[i].resize(size[i]);
        for (int& p : racks[i]) cin >> p;
    }
    cout << findPrice(m, k, size) << '\n';
    return 0;
}
