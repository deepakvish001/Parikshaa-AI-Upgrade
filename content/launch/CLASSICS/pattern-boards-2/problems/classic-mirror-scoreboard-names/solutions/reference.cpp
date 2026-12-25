#include <bits/stdc++.h>
using namespace std;

void fill(string& half, size_t size, int* left, const string& middle, vector<string>& found) {
    if (half.size() == size) {
        string back(half.rbegin(), half.rend());
        found.push_back(half + middle + back);
        return;
    }
    for (int c = 0; c < 26; c++) {
        if (!left[c]) continue;
        left[c]--;
        half.push_back('a' + c);  // viz: put
        fill(half, size, left, middle, found);
        half.pop_back();
        left[c]++;
    }
}

// Return every different palindrome that uses all letters of s.
vector<string> listPalindromes(const string& s) {
    int left[26] = {0};
    for (char ch : s) left[ch - 'a']++;
    string middle;
    int odd = 0;
    for (int c = 0; c < 26; c++) {
        if (left[c] % 2) {
            odd++;
            middle = string(1, 'a' + c);
        }
        left[c] /= 2;
    }
    vector<string> found;
    if (odd > 1) return found;
    string half;
    fill(half, s.size() / 2, left, middle, found);
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<string> found = listPalindromes(s);
    if (found.empty()) cout << "none\n";
    for (const string& word : found) cout << word << '\n';
    return 0;
}
