#include <bits/stdc++.h>
using namespace std;

bool couldBeTyped(const string& word, const string& typed) {
    size_t i = 0;
    for (size_t j = 0; j < typed.size(); j++) {
        if (i < word.size() && typed[j] == word[i]) {
            i++;  // viz: take
        } else if (j == 0 || typed[j] != typed[j - 1]) {
            return false;
        }
    }
    return i == word.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string word, typed;
    cin >> word >> typed;
    cout << (couldBeTyped(word, typed) ? "YES" : "NO") << '\n';
    return 0;
}
