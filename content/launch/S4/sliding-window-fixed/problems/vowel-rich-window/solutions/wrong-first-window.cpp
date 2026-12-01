#include <bits/stdc++.h>
using namespace std;

static bool isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

// Mistake: the first piece is built with i <= k, so it holds k + 1 letters (s[k] is the '\0'
// after the last letter when k = n). The slide then keeps that size, so every count is for
// k + 1 letters, and the starts are shifted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int k;
    cin >> s >> k;
    int n = s.size();
    int cnt = 0;
    for (int i = 0; i <= k; i++) cnt += isVowel(s[i]);
    int best = cnt, start = 1;
    for (int i = k + 1; i < n; i++) {
        cnt += isVowel(s[i]) - isVowel(s[i - k - 1]);
        if (cnt > best) {
            best = cnt;
            start = i - k + 1;
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}
