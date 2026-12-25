#include <bits/stdc++.h>
using namespace std;

// one direction turned into the first quadrant, with the parity of the turns in the last bit
long long directionKey(long long dx, long long dy) {
    long long a = llabs(dx), b = llabs(dy);
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    dx /= a;
    dy /= a;
    int turns = 0;
    while (!(dx > 0 && dy >= 0)) {
        long long t = dx;
        dx = dy;
        dy = -t;
        turns ^= 1;
    }
    return (dx << 32) | (dy << 1) | turns;
}

// poles are (x[i], y[i]). Return {total, best pole, its count}.
array<long long, 3> rightCorners(int n, const vector<long long>& x, const vector<long long>& y) {
    long long total = 0, pole = 1, best = 0;
    vector<long long> keys;
    for (int i = 0; i < n; i++) {
        keys.clear();
        for (int j = 0; j < n; j++)
            if (j != i) keys.push_back(directionKey(x[j] - x[i], y[j] - y[i]));
        sort(keys.begin(), keys.end());
        long long here = 0;
        size_t at = 0;
        while (at < keys.size()) {
            long long count_of[2] = {0, 0};
            size_t end = at;
            while (end < keys.size() && (keys[end] >> 1) == (keys[at] >> 1)) count_of[keys[end++] & 1]++;
            here += count_of[0] * count_of[1];
            at = end;
        }
        total += here;  // viz: corner
        if (here > best) {
            best = here;
            pole = i + 1;
        }
    }
    return {total, pole, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    auto r = rightCorners(n, x, y);
    cout << r[0] << ' ' << r[1] << ' ' << r[2] << '\n';
    return 0;
}
