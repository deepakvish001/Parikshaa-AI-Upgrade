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
    // TODO: your code here
    return 0;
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
    // solve and print
    return 0;
}
