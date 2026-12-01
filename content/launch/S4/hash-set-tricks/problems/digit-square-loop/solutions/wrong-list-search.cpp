#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: it keeps the numbers shown so far in a plain list and searches the whole
// list after every step. A start with s steps costs about s^2 / 2 comparisons: with 100 starts of
// about 15000 steps each that is about 10^10 comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, q;
    cin >> w >> q;
    long long half = 1;
    for (int d = 0; d < w / 2; d++) half *= 10;
    long long size = half * half;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        vector<long long> shown;
        int answer_steps = 0, answer_loop = 0;
        for (;;) {
            int at = -1;
            for (int i = 0; i < (int)shown.size(); i++) {
                if (shown[i] == x) { at = i; break; }
            }
            if (at >= 0) {
                answer_steps = (int)shown.size();
                answer_loop = answer_steps - at;
                break;
            }
            shown.push_back(x);
            x = x * x / half % size;
        }
        out += to_string(answer_steps) + " " + to_string(answer_loop) + "\n";
    }
    cout << out;
    return 0;
}
