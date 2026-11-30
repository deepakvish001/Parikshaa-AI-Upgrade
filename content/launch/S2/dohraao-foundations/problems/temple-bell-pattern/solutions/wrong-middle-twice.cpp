#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case is k == 0, so bell 1 is written on the way down AND on the way up.
void ring(int k, vector<int> &line) {
    if (k == 0) return;
    line.push_back(k);
    ring(k - 1, line);
    line.push_back(k);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> line;
        ring(n, line);
        for (size_t i = 0; i < line.size(); i++) {
            if (i > 0) cout << ' ';
            cout << line[i];
        }
        cout << '\n';
    }
    return 0;
}
