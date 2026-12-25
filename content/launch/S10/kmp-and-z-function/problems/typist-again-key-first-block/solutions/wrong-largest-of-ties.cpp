#include <bits/stdc++.h>
using namespace std;

// Return {least time, block length}; block length 0 means the button is not used.
pair<long long, int> fewestPresses(const string& s, int c) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = i < right ? min(right - i, z[i - left]) : 0;
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) left = i, right = i + k;
    }
    long long saved = 0;
    int block = 0;
    for (int size = 1; size < n; size++) {
        int copies = z[size] / size;
        long long gain = (long long)(size - c) * copies;  // viz: try
        if (gain > saved || (gain == saved && gain > 0)) saved = gain, block = size;
    }
    return {n - saved, block};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    string s;
    cin >> n >> c >> s;
    auto [best, block] = fewestPresses(s, c);
    cout << best << ' ' << block << '\n';
    return 0;
}
