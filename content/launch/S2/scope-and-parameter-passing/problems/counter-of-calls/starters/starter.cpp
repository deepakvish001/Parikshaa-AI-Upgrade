#include <bits/stdc++.h>
using namespace std;

int rings = 0;  // global counter: every function in the file can see it

// A new day starts: set rings back to 0.
void newDay() {
    // TODO: your code here
}

// Called once for every vehicle. Add 1 to rings when speed is above limit.
void ring(int speed, int limit) {
    // TODO: your code here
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
        out += to_string(rings);
        out += '\n';
    }
    cout << out;
    return 0;
}
