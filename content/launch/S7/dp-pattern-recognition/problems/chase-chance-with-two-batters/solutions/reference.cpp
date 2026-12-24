#include <bits/stdc++.h>
using namespace std;

double winChance(int balls, int runs, const vector<int>& a, const vector<int>& b) {
    vector<array<double, 2>> later(runs + 1, {0, 0}), now(runs + 1, {0, 0});
    later[0] = {1, 1};
    now[0] = {1, 1};
    for (int ball = balls - 1; ball >= 0; ball--) {
        int over = ball % 6 == 5;
        for (int need = 1; need <= runs; need++) {
            for (int who = 0; who < 2; who++) {
                const vector<int>& p = who == 0 ? a : b;
                int stay = who ^ over;
                now[need][who] = (p[0] * later[need][stay] + p[1] * later[need - 1][stay ^ 1] + p[2] * later[max(need - 2, 0)][stay] + p[3] * later[max(need - 4, 0)][stay]) / 100.0;  // viz: ball
            }
        }
        later = now;
    }
    return later[runs][0];
}

int main() {
    int balls, runs;
    cin >> balls >> runs;
    vector<int> a(5), b(5);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    printf("%.9f\n", winChance(balls, runs, a, b));
    return 0;
}
