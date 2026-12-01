#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n), k(n);
    for (int p = 0; p < n; p++) cin >> h[p] >> k[p];
    vector<int> line;   // TODO: the ids (1-based), front to back
    for (size_t j = 0; j < line.size(); j++) cout << (j ? " " : "") << line[j];
    cout << "\n";
    return 0;
}
