#include <bits/stdc++.h>
using namespace std;

vector<int> zArray(const string& s) {
    int len = s.size();
    vector<int> z(len, 0);
    for (int i = 1, left = 0, right = 0; i < len; i++) {
        if (i < right) z[i] = min(right - i, z[i - left]);
        while (i + z[i] < len && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] > right) left = i, right = i + z[i];
    }
    return z;
}

// returns {count, first position or -1}
pair<int, int> nearMatches(const string& text, const string& word) {
    // TODO: your code here
    return {0, -1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
