#include <bits/stdc++.h>
using namespace std;

vector<int> codes(const string& s) {
    vector<int> out(s.size());
    int last[26];
    fill(last, last + 26, -1);
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] <= '9') {
            out[i] = -1 - (s[i] - '0');
        } else {
            int c = s[i] - 'a';
            out[i] = last[c] < 0 ? 0 : i - last[c];
            last[c] = i;
        }
    }
    return out;
}

// Return {number of places, 1-based start of the first one or -1}.
pair<int, int> findSlogan(const string& p, const string& t) {
    vector<int> pat = codes(p), text = codes(t);
    int m = pat.size();
    vector<int> fail(m + 1, 0);
    int k = 0;
    for (int i = 1; i < m; i++) {
        int v = pat[i];
        while (k > 0 && pat[k] != (v <= k ? v : 0)) k = fail[k];
        if (pat[k] == (v <= k ? v : 0)) k++;
        fail[i + 1] = k;
    }
    int total = 0, first = -1;
    k = 0;
    for (int i = 0; i < (int)text.size(); i++) {
        int v = text[i];  // viz: read
        while (k > 0 && pat[k] != (v <= k ? v : 0)) k = fail[k];
        if (pat[k] == (v <= k ? v : 0)) k++;
        if (k == m) {
            total++;
            if (first < 0) first = i - m + 2;
            k = fail[k];
        }
    }
    return {total, first};
}

int main() {
    string p, t;
    cin >> p >> t;
    auto [total, first] = findSlogan(p, t);
    cout << total << ' ' << first << '\n';
    return 0;
}
