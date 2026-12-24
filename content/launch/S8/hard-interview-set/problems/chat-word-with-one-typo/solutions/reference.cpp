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
    int n = text.size(), m = word.size();
    vector<int> ahead = zArray(word + "#" + text);
    vector<int> behind = zArray(string(word.rbegin(), word.rend()) + "#" + string(text.rbegin(), text.rend()));
    int found = 0, first = -1;
    for (int i = 0; i + m <= n; i++) {
        int front = ahead[m + 1 + i];
        int back = behind[m + 1 + n - m - i];
        bool fits = front + back >= m - 1;
        found += fits;  // viz: at
        if (fits && first < 0) first = i + 1;
    }
    return {found, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string text, word;
    cin >> text >> word;
    auto [found, first] = nearMatches(text, word);
    cout << found << ' ' << first << '\n';
    return 0;
}
