#include <bits/stdc++.h>
using namespace std;

// Return the roster after k turns in direction d ('L' or 'R').
vector<string> rotateRoster(const vector<string>& names, long long k, char d) {
    int n = names.size();
    vector<string> rotated;
    int s = k % n;  // viz: shrink
    if (d == 'R') {
        s = (n - s) % n;  // viz: turn
    }
    for (int i = 0; i < n; i++) {
        rotated.push_back(names[(s + i) % n]);  // viz: place
    }
    return rotated;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long k;
        char d;
        cin >> n >> k >> d;
        vector<string> names(n);
        for (int i = 0; i < n; i++) cin >> names[i];
        vector<string> rotated = rotateRoster(names, k, d);
        for (int i = 0; i < n; i++) {
            if (i > 0) out += ' ';
            out += rotated[i];
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
