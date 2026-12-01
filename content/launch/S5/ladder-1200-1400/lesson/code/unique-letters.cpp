#include <bits/stdc++.h>
using namespace std;

// Mixed example 3: keep each different letter exactly once, keep their order,
// and make the result the smallest in dictionary order.
// Tools: a monotonic stack plus a greedy rule (pop only if the letter comes again).

string smallestOnce(const string& s) {
    int last[26];
    for (int i = 0; i < (int)s.size(); i++) last[s[i] - 'a'] = i;
    bool inStack[26] = {false};
    string st;                                   // a string used as a stack: back() is the top
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (inStack[c - 'a']) continue;          // already placed at its best spot
        // Pop a bigger top only if that letter appears again later.
        while (!st.empty() && st.back() > c && last[st.back() - 'a'] > i) {
            inStack[st.back() - 'a'] = false;
            st.pop_back();
        }
        st.push_back(c);
        inStack[c - 'a'] = true;
    }
    return st;
}

int main() {
    vector<string> words = {"dcbadcb", "mango", "banana", "zyxzyx", "abacb"};
    for (const string& w : words) cout << w << " -> " << smallestOnce(w) << "\n";
    return 0;
}
