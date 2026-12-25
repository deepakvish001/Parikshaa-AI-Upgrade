#include <bits/stdc++.h>
using namespace std;

int seeStage(int n, int p, int s, const vector<int>& h) {
    int tallest = 0, seen = 0;
    for (int i = 0; i < n; i++) {
        int height = h[i] + (i >= n - p ? s : 0);  // viz: look
        if (height > tallest) {
            seen++;
            tallest = height;
        }
    }
    return seen;
}

int main() {
    int n, p, s;
    cin >> n >> p >> s;
    vector<int> h(n);
    for (int& v : h) cin >> v;
    cout << seeStage(n, p, s, h) << '\n';
    return 0;
}
