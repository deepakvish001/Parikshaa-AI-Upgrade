#include <bits/stdc++.h>
using namespace std;

int main() {
    string line;
    getline(cin, line);
    int cnt[26] = {0};
    for (char c : line) {
        if (c >= 'A' && c <= 'Z') c = (char)(c - 'A' + 'a');   // ignore case
        if (c >= 'a' && c <= 'z') cnt[c - 'a']++;              // skip spaces and others
    }
    int best = 0;
    for (int i = 1; i < 26; i++)
        if (cnt[i] > cnt[best]) best = i;                     // strict >: a ties to the earlier letter
    cout << (char)('a' + best) << ' ' << cnt[best] << '\n';
    return 0;
}
