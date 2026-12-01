#include <bits/stdc++.h>
using namespace std;

// The pile is a stack on two parallel vectors: vals[i] is the weight of the i-th parcel from the bottom,
// mins[i] is the lightest weight among vals[0..i]. The top is the last cell.
vector<int> vals, mins;
// hist is a stack of changes that can still be undone: ('+', w) for a push, ('-', w) for a pop.
vector<pair<char, int>> hist;

void putOnTop(int w) {
    int low = mins.empty() ? w : std::min(w, mins.back());
    vals.push_back(w);
    mins.push_back(low);
}

void pushParcel(int w) {
    putOnTop(w);
    hist.push_back({'+', w});  // viz: push
}

void popParcel() {
    if (vals.empty()) return;  // an empty pile: nothing happens and nothing is recorded
    int w = vals.back();
    vals.pop_back();
    mins.pop_back();
    hist.push_back({'-', w});  // viz: pop
}

// Cancels the newest change that is still in hist. Returns its kind, or "" if there was none.
string undoLast() {
    if (hist.empty()) return "";  // nothing to undo
    auto [kind, w] = hist.back();
    hist.pop_back();
    if (kind == '+') {
        vals.pop_back();  // the parcel of that push is on top again: take it off
        mins.pop_back();
    } else {
        putOnTop(w);  // put the popped parcel back on top
    }
    return kind == '+' ? "push" : "pop";  // viz: undo
}

// The lightest weight in the pile, or -1 if the pile is empty.
int lightest() {
    if (vals.empty()) return -1;
    return mins.back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out, c;
    while (q--) {
        cin >> c;
        if (c == "+") {
            int w;
            cin >> w;
            pushParcel(w);
        } else if (c == "-") {
            popParcel();
        } else if (c == "u") {
            undoLast();
        } else {
            int ans = lightest();
            out += (ans == -1 ? string("EMPTY") : to_string(ans));  // viz: ask
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
