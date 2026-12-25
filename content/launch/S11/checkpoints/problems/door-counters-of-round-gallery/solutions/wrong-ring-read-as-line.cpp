#include <bits/stdc++.h>
using namespace std;

int countNights(int n, const vector<int>& uses) {
    int used = 0, blocks = 0, odd = 0;
    for (int i = 0; i < n; i++) {
        int before = uses[(i + n - 1) % n];
        if (uses[i] > 0) {  // viz: door
            used++;
            if (i == 0 || before == 0) blocks++;
        }
        if ((uses[i] + before) % 2) odd++;
    }
    if (blocks > 1 || odd > 2) return 0;
    if (odd == 2) return 2;
    if (used == 0 || used == n) return n;
    return used + 1;
}

int main() {
    int n;
    cin >> n;
    vector<int> uses(n);
    for (int& x : uses) cin >> x;
    cout << countNights(n, uses) << endl;
    return 0;
}
