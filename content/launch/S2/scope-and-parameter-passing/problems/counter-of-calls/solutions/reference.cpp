#include <bits/stdc++.h>
using namespace std;

int rings = 0;  // global: every function in the file can see it

// A new day starts: the counter goes back to 0.
void newDay() {
    rings = 0;  // viz: reset
}

// Called once for every vehicle. It changes the global counter, not a local copy.
void ring(int speed, int limit) {
    if (speed > limit) {
        rings++;  // viz: ring
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, limit;
        cin >> n >> limit;
        newDay();
        for (int i = 0; i < n; i++) {
            int speed;
            cin >> speed;
            ring(speed, limit);
        }
        out += to_string(rings);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
