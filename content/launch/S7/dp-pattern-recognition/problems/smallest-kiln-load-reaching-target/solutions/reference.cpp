#include <bits/stdc++.h>
using namespace std;

int smallestLoad(const vector<int>& weight, int w) {
    int total = 0;
    for (int x : weight) total += x;
    vector<char> can(total + 1, 0);
    can[0] = 1;
    for (int x : weight) {
        for (int s = total; s >= x; s--) can[s] |= can[s - x];  // viz: add
    }
    for (int s = w; s <= total; s++)
        if (can[s]) return s;
    return -1;
}

int main() {
    int n, w;
    cin >> n >> w;
    vector<int> weight(n);
    for (int& x : weight) cin >> x;
    cout << smallestLoad(weight, w) << '\n';
    return 0;
}
