#include <bits/stdc++.h>
using namespace std;

// Put the anticlockwise turn numbers into chosen. Return false if impossible.
bool turnWheel(int n, long long m, long long t, vector<int>& chosen) {
    int total = (int)((long long)n * (n + 1) / 2);
    long long need = ((total - t) % m + m) % m;
    if (need % 2 == 1) {
        if (m % 2 == 0) return false;
        need += m;
    }
    long long k = need / 2;
    if (k > total) return false;
    for (int step = n; step >= 1; step--) {
        if (step <= k) {  // viz: pick
            chosen.push_back(step);
            k -= step;
        }
    }
    return true;
}

int main() {
    int n;
    long long m, t;
    cin >> n >> m >> t;
    vector<int> chosen;
    if (!turnWheel(n, m, t, chosen)) {
        cout << -1 << '\n';
        return 0;
    }
    cout << chosen.size() << '\n';
    for (size_t i = 0; i < chosen.size(); i++) cout << (i ? " " : "") << chosen[i];
    if (!chosen.empty()) cout << '\n';
    return 0;
}
