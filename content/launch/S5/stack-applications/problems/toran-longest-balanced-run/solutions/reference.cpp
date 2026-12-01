#include <bits/stdc++.h>
using namespace std;

// The opener that a closer needs: ')' -> '(', ']' -> '[', '}' -> '{'.
char openOf(char c) {
    if (c == ')') return '(';
    if (c == ']') return '[';
    return '{';
}

// Returns {length, start} of the longest balanced stretch, start counted from 1;
// the leftmost one on ties; {0, 0} if there is none.
pair<int, int> longestBalanced(const string& s) {
    // st[0] is a wall: the index just before the stretch that can still grow (-1 at first).
    // Above the wall are the indices of openers that are still waiting for their closer.
    vector<int> st = {-1};
    int best = 0, start = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            st.push_back(i);  // viz: push
        } else if (st.size() > 1 && s[st.back()] == openOf(c)) {
            st.pop_back();
            // The stretch after the new top is balanced: it ends at i.
            int length = i - st.back();  // viz: match
            if (length > best) {  // strict: an equal stretch found later is further right
                best = length;
                start = st.back() + 2;
            }
        } else {
            // A closer with no opener, or with the wrong kind on top: it becomes the new wall.
            st.assign(1, i);  // viz: reset
        }
    }
    return {best, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out, s;
    while (t--) {
        cin >> s;
        auto [best, start] = longestBalanced(s);
        out += to_string(best) + " " + to_string(start) + "\n";
    }
    cout << out;
    return 0;
}
