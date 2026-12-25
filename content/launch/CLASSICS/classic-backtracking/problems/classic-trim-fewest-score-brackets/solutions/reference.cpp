#include <bits/stdc++.h>
using namespace std;

static string s_;
static set<string> found_;
static int opens_[50], closes_[50], stop_[50];

static void build(int i, int depth, int moreOpen, int moreClose, string& text) {
    int n = s_.size();
    if (moreOpen > opens_[i] || moreClose > closes_[i] || depth > closes_[i] - moreClose) return;
    if (i == n) {
        found_.insert(text);
        return;
    }
    char ch = s_[i];
    size_t before = text.size();
    if (ch != '(' && ch != ')') {
        text += ch;
        build(i + 1, depth, moreOpen, moreClose, text);
        text.resize(before);
        return;
    }
    int j = stop_[i], len = j - i;
    int can = ch == '(' ? moreOpen : moreClose;
    for (int gone = 0; gone <= min(len, can); gone++) {
        int keep = len - gone;  // viz: run
        text.append(keep, ch);
        if (ch == '(') build(j, depth + keep, moreOpen - gone, moreClose, text);
        else if (keep <= depth) build(j, depth - keep, moreOpen, moreClose - gone, text);
        text.resize(before);
    }
}
// Return the sorted list of all different balanced notes with the fewest brackets deleted.
vector<string> balancedNotes(const string& s) {
    s_ = s;
    found_.clear();
    int n = s.size(), dropOpen = 0, dropClose = 0;
    for (char ch : s) {
        if (ch == '(') dropOpen++;
        else if (ch == ')') {
            if (dropOpen) dropOpen--;
            else dropClose++;
        }
    }
    opens_[n] = closes_[n] = 0;
    for (int i = n - 1; i >= 0; i--) {
        opens_[i] = opens_[i + 1] + (s[i] == '(');
        closes_[i] = closes_[i + 1] + (s[i] == ')');
        stop_[i] = (i + 1 < n && s[i + 1] == s[i]) ? stop_[i + 1] : i + 1;
    }
    string text;
    build(0, 0, dropOpen, dropClose, text);
    return vector<string>(found_.begin(), found_.end());
}

int main() {
    string s;
    cin >> s;
    vector<string> answer = balancedNotes(s);
    cout << answer.size() << '\n';
    for (const string& t : answer) cout << t << '\n';
    return 0;
}
