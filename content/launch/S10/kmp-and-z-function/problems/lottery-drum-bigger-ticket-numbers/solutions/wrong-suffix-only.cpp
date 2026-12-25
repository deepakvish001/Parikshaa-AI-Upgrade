#include <bits/stdc++.h>
using namespace std;

// Return how many different rotations of s are strictly bigger than s.
int biggerRotations(const string& s) {
    int n = s.size();
    string d = s + s;
    vector<int> z(2 * n, 0);
    for (int i = 1, left = 0, right = 0; i < 2 * n; i++) {
        int k = i < right ? min(right - i, z[i - left]) : 0;
        while (i + k < 2 * n && d[k] == d[i + k]) k++;
        z[i] = k;
        if (i + k > right) left = i, right = i + k;
    }
    int total = 0;
    for (int i = 1; i < n; i++) {
        int k = z[i];
        if (k >= n) break;  // viz: turn
        if (i + k < n && d[i + k] > d[k]) total++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    cout << biggerRotations(s) << '\n';
    return 0;
}
