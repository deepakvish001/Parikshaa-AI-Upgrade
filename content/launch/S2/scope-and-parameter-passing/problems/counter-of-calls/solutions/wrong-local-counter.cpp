#include <bits/stdc++.h>
using namespace std;

int rings = 0;

void newDay() {
    rings = 0;
}

// Wrong: declares its own rings inside the function. This local box is born at 0 on
// every call and dies when the call ends, and it hides the global, which stays 0.
void ring(int speed, int limit) {
    int rings = 0;
    if (speed > limit) rings++;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, limit;
        cin >> n >> limit;
        newDay();
        for (int i = 0; i < n; i++) {
            int speed;
            cin >> speed;
            ring(speed, limit);
        }
        cout << rings << '\n';
    }
    return 0;
}
