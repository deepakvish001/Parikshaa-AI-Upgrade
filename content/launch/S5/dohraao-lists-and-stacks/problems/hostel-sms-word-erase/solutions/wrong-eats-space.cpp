#include <bits/stdc++.h>
using namespace std;

// On ^ it deletes the last word AND the space in front of it, so "kal_milte_hain" becomes
// "kal_milte" instead of "kal_milte_".
string typeMessage(const string& keys) {
    string msg;
    for (char ch : keys) {
        if (ch == '<') {
            if (!msg.empty()) msg.pop_back();
        } else if (ch == '^') {
            while (!msg.empty() && msg.back() == '_') msg.pop_back();
            while (!msg.empty() && msg.back() != '_') msg.pop_back();
            if (!msg.empty()) msg.pop_back();  // the space before the word goes too
        } else {
            msg.push_back(ch);
        }
    }
    return msg;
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
