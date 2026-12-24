#include <bits/stdc++.h>
using namespace std;

// Return {complete maps, zeros still needed}.
pair<int, int> readMaps(const vector<int>& signal) {
    int maps = 0, need = 0;
    for (int x : signal) {
        if (need == 0) need = 1;
        need += x > 0 ? 1 : -1;  // viz: read
        if (need == 0) maps++;
    }
    return {maps, need};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> signal(m);
    for (int& x : signal) cin >> x;
    auto [maps, need] = readMaps(signal);
    cout << maps << ' ' << need << '\n';
    return 0;
}
