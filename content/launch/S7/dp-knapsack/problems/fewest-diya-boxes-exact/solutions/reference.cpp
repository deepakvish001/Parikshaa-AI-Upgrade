#include <bits/stdc++.h>
using namespace std;

int fewestBoxes(int n, int x, const vector<int>& size_) {
    int none = x + 1;
    vector<int> fewest(x + 1, none);
    fewest[0] = 0;
    for (int s : size_) {
        for (int c = s; c <= x; c++) {
            if (fewest[c - s] + 1 < fewest[c]) fewest[c] = fewest[c - s] + 1;
        }
        int now = fewest[x];  // viz: size
        (void)now;
    }
    return fewest[x] < none ? fewest[x] : -1;
}

int main() {
    int n, x;
    cin >> n >> x;
    vector<int> size_(n);
    for (int& s : size_) cin >> s;
    cout << fewestBoxes(n, x, size_) << '\n';
    return 0;
}
