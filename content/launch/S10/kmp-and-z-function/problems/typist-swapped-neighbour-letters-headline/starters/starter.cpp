#include <bits/stdc++.h>
using namespace std;

vector<int> zArray(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = i < right ? min(right - i, z[i - left]) : 0;
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) left = i, right = i + k;
    }
    return z;
}

// Return {number of windows carrying p, 1-based start of the first; 0 if none}.
pair<int, int> findHeadline(const string& p, const string& t) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
