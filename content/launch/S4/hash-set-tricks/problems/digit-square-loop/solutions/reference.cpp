#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, q;
    cin >> w >> q;
    long long half = 1, size = 1;
    for (int d = 0; d < w / 2; d++) half *= 10;   // dropping the last w / 2 digits is / half
    size = half * half;                           // keeping the last w digits of the rest is % size
    string out;
    while (q--) {
        long long x;
        cin >> x;
        unordered_map<long long, int> first;      // number -> step at which it was first shown
        int step = 0;
        while (!first.count(x)) {
            first[x] = step;   // viz: show
            x = x * x / half % size;              // x * x < 10^16 fits in long long
            step++;
        }
        int loop = step - first[x];
        out += to_string(step) + " " + to_string(loop);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
