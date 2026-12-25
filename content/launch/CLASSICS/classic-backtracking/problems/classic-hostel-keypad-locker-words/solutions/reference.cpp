#include <bits/stdc++.h>
using namespace std;

const char* KEYS[10] = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

void spell(const string& digits, size_t i, string& word, vector<string>& words) {
    if (i == digits.size()) {
        words.push_back(word);  // viz: save
        return;
    }
    for (const char* p = KEYS[digits[i] - '0']; *p; p++) {
        word.push_back(*p);
        spell(digits, i + 1, word, words);
        word.pop_back();
    }
}

// digits holds keys 2 to 9. Return all words in dictionary order.
vector<string> keypadWords(const string& digits) {
    vector<string> words;
    string word;
    spell(digits, 0, word, words);
    return words;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string digits;
    cin >> digits;
    for (const string& word : keypadWords(digits)) cout << word << '\n';
    return 0;
}
