#include <bits/stdc++.h>
using namespace std;

// Return {number of removed brackets, the text that is left}.
pair<int, string> cleanNote(const string& s) {
    vector<char> keep(s.size(), 1);
    vector<int> waiting;
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] == '(') {
            waiting.push_back(i);  // viz: open
        } else if (s[i] == ')') {
            if (!waiting.empty()) {
                waiting.pop_back();  // viz: pair
            } else {
                keep[i] = 0;  // viz: drop
            }
        }
    }
    for (int i : waiting) keep[i] = 0;  // viz: left
    string text;
    for (int i = 0; i < (int)s.size(); i++)
        if (keep[i]) text += s[i];
    return {(int)(s.size() - text.size()), text};
}

int main() {
    string s;
    cin >> s;
    auto [removed, text] = cleanNote(s);
    cout << removed << '\n' << (text.empty() ? "-" : text) << '\n';
    return 0;
}
