#include <bits/stdc++.h>
using namespace std;

string smallestPart(const string& text, const string& word) {
    int n = text.size(), m = word.size();
    int start = -1, len = n + 1;
    int i = 0;
    while (i < n) {
        int j = 0;
        while (i < n) {
            if (text[i] == word[j]) {
                if (++j == m) break;
            }
            i++;
        }
        if (j < m) break;
        int end = i;  // viz: found
        j = m - 1;
        while (true) {
            if (text[i] == word[j]) {
                if (--j < 0) break;
            }
            i--;
        }
        if (end - i + 1 < len) {  // viz: tight
            start = i;
            len = end - i + 1;
        }
        i = end + 1;
    }
    return start < 0 ? "-" : text.substr(start, len);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string text, word;
    cin >> text >> word;
    cout << smallestPart(text, word) << '\n';
    return 0;
}
