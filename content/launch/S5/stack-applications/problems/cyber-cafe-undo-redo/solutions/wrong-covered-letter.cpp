// WRONG: keeps deleted letters in the buffer for undo, but when typing writes over such a letter and is
// undone, it does not put the old letter back. "abc", D 2, T x, U, U gives "axc" instead of "abc".
#include <bits/stdc++.h>
using namespace std;

// The text is a stack of letters on an array: buf[0..size-1] is the text. Cells at size and beyond
// are not part of the text, but their old letters are kept, because an undo of a delete brings them back.
vector<char> buf;
int size_ = 0;
// An edit: kind 'T' (letter typed, letter it covered) or 'D' (how many deleted).
struct Edit {
    char kind;
    char typed, covered;
    int count;
};
vector<Edit> undoStack, redoStack;

// Write c at position size_ and grow the text by one. Return the letter that was there before (0 if none).
char put(char c) {
    char old = 0;
    if (size_ < (int)buf.size()) {
        old = buf[size_];
        buf[size_] = c;
    } else {
        buf.push_back(c);
    }
    size_++;
    return old;
}

void typeChar(char c) {
    char old = put(c);
    undoStack.push_back({'T', c, old, 0});
    redoStack.clear();
}

void deleteLast(long long k) {
    int d = (int)min<long long>(k, size_);
    if (d == 0) return;  // nothing to delete: not an edit
    size_ -= d;  // the letters stay in buf; they are just outside the text now
    undoStack.push_back({'D', 0, 0, d});
    redoStack.clear();
}

void undo() {
    if (undoStack.empty()) return;
    Edit e = undoStack.back();
    undoStack.pop_back();
    if (e.kind == 'T') {
        size_--;
        // BUG: the letter that the typing covered is not put back
    } else {
        size_ += e.count;  // the deleted letters are still in buf, untouched
    }
    redoStack.push_back(e);
}

void redo() {
    if (redoStack.empty()) return;
    Edit e = redoStack.back();
    redoStack.pop_back();
    if (e.kind == 'T') put(e.typed);
    else size_ -= e.count;
    undoStack.push_back(e);
}

char charAt(long long p) {
    if (p > size_) return '-';
    return buf[p - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out, c;
    while (q--) {
        cin >> c;
        if (c == "T") {
            string ch;
            cin >> ch;
            typeChar(ch[0]);
        } else if (c == "D") {
            long long k;
            cin >> k;
            deleteLast(k);
        } else if (c == "U") {
            undo();
        } else if (c == "R") {
            redo();
        } else {
            long long p;
            cin >> p;
            char ans = charAt(p);
            out += ans;
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
