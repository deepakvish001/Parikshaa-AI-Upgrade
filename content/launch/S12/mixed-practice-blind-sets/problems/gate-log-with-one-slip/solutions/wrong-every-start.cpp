#include <bits/stdc++.h>
using namespace std;

long long solve(const string& s) {
    int n = s.size();
    long long total = 0;
    for (int l = 0; l < n; l++) {
        int sum = 0, low = 0;
        for (int r = l; r < n; r++) {
            sum += s[r] == 'O' ? 1 : -1;
            low = std::min(low, sum);
            if (((sum == 0 || sum == 2) && low >= 0) || (sum == -2 && low >= -2)) total++;
        }
    }
    return total;
}
int main() {
    string s;
    cin >> s;
    cout << solve(s) << '\n';
}
