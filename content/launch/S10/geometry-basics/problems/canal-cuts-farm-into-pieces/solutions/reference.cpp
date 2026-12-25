#include <bits/stdc++.h>
using namespace std;

struct Meet {
    long long top, bottom;  // the place is top / bottom, bottom > 0
    bool swaps;
};

// Corner i is at (x[i], y[i]). Return the number of pieces.
int countPieces(const vector<long long>& x, const vector<long long>& y) {
    int n = x.size(), first = 0;
    while (y[first] == 0) first++;
    vector<Meet> found;
    int last = first;
    bool onLine = false;
    long long run = 0;
    for (int step = 1; step <= n; step++) {
        int i = (first + step) % n;
        if (y[i] == 0) {
            run = onLine ? min(run, x[i]) : x[i];
            onLine = true;
            continue;
        }
        bool swaps = (y[i] > 0) != (y[last] > 0);
        if (onLine) {
            found.push_back({run, 1, swaps});
            onLine = false;
        } else if (swaps) {
            long long top = x[last] * y[i] - y[last] * x[i], bottom = y[i] - y[last];
            if (bottom < 0) top = -top, bottom = -bottom;
            found.push_back({top, bottom, true});
        }
        last = i;
    }
    sort(found.begin(), found.end(), [](const Meet& a, const Meet& b) { return a.top * b.bottom < b.top * a.bottom; });
    int pieces = 1;
    bool inside = false;
    for (const Meet& m : found) {
        if (inside) pieces++;  // viz: meet
        if (m.swaps) inside = !inside;
    }
    return pieces;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countPieces(x, y) << '\n';
    return 0;
}
