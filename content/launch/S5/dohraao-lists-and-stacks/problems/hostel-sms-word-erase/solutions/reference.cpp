#include <bits/stdc++.h>
using namespace std;

string typeMessage(const string& keys) {
    // The message is a stack of characters: keys only ever change its end.
    string msg;
    for (char ch : keys) {
        if (ch == '<') {
            if (!msg.empty()) msg.pop_back();  // backspace; on an empty message nothing happens
            size_t n = msg.size();  // viz: back
            (void)n;
        } else if (ch == '^') {
            // Delete the last word: first the spaces at the end, then the letters back to a space.
            // Each character is popped at most once, so the whole message costs O(len(keys)).
            while (!msg.empty() && msg.back() == '_') msg.pop_back();
            while (!msg.empty() && msg.back() != '_') msg.pop_back();
            size_t n = msg.size();  // viz: word
            (void)n;
        } else {
            msg.push_back(ch);  // a letter or a space
        }
    }
    string text = msg;  // viz: done
    return text;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        string keys;
        cin >> keys;
        string text = typeMessage(keys);
        out += text.empty() ? "EMPTY" : text;
        out += '\n';
    }
    cout << out;
    return 0;
}
