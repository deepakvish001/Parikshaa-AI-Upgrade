#include <cstdint>
#include <bits/stdc++.h>
using namespace std;

// A boss chain can be 100000 people long, so levelOf can be 100000 frames deep.
// Each frame here is small (one int argument, one int local), and 100000 of them fit
// in the usual 8 MB stack. Never go much deeper than that with recursion in C++.
int boss[100001];
int16_t level[100001];  // 0 means "not known yet"

int levelOf(int i) {
    // Already found once: give the stored answer, no new calls.
    if (level[i] != 0) return level[i];
    // Base case: a top boss is at level 1.
    if (boss[i] == 0) {
        level[i] = 1;  // viz: base
        return level[i];
    }
    // Leap of faith: levelOf(boss) gives the boss's level; I am one below.
    int up = levelOf(boss[i]);
    level[i] = up + 1;  // viz: fill
    return level[i];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) cin >> boss[i];
    string out;
    int deepest = 0;
    for (int i = 1; i <= n; i++) {
        int d = levelOf(i);
        out += to_string(d);
        out += (i == n ? '\n' : ' ');
        deepest = max(deepest, d);
    }
    out += to_string(deepest);
    out += '\n';
    cout << out;
    return 0;
}
