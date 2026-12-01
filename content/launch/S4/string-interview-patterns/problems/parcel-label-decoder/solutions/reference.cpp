#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    getline(cin, s);
    int n = s.size();
    vector<string> words;
    int i = 0;
    while (i < n) {
        // The length is the digits from i up to the first '#'. The length itself has no '#',
        // so this '#' is the separator, even if the word after it holds '#' too.
        int j = i;
        while (s[j] != '#') j++;
        int length = stoi(s.substr(i, j - i));  // viz: length
        // Take exactly `length` characters after the '#', whatever they are.
        words.push_back(s.substr(j + 1, length));  // viz: word
        i = j + 1 + length;
    }
    string out = to_string(words.size()) + "\n";
    for (const string& w : words) {
        out += w;
        out += '\n';
    }
    cout << out;
    return 0;
}
