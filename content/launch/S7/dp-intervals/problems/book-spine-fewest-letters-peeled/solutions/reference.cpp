#include <bits/stdc++.h>
using namespace std;

int fewestPeeled(const string& s) {
    int n = s.size();
    vector<int> cost(n, 0);
    for (int i = n - 2; i >= 0; i--) {
        int inside = 0, left = 0;
        for (int j = i + 1; j < n; j++) {
            int below = cost[j];
            if (s[j] == s[i]) left = inside;
            else left = std::min(below, left) + 1;
            cost[j] = left;  // viz: cell
            inside = below;
        }
    }
    return cost[n - 1];
}

int main() {
    string s;
    cin >> s;
    cout << fewestPeeled(s) << '\n';
    return 0;
}
