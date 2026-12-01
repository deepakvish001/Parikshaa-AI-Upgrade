#include <bits/stdc++.h>
using namespace std;

// One side of the trolley: a stack of books with, next to each book, the biggest thickness from
// the bottom of this stack up to it. The top is the book at this end of the row.
struct Side {
    vector<int> val, mx;
    void push(int x) {
        val.push_back(x);
        mx.push_back(mx.empty() ? x : std::max(mx.back(), x));
    }
    void pop() { val.pop_back(); mx.pop_back(); }
    bool empty() const { return val.empty(); }
    int top() const { return mx.back(); }
};

// dst is empty: move the bottom half of src (the books nearest to dst's end, at least one) to dst,
// and rebuild the running maxima of both.
void refill(Side& src, Side& dst) {
    int half = ((int)src.val.size() + 1) / 2;
    vector<int> all = src.val;
    src.val.clear();
    src.mx.clear();
    for (int i = half; i < (int)all.size(); i++) src.push(all[i]);
    for (int i = half - 1; i >= 0; i--) dst.push(all[i]);
}

vector<int> runTrolley(const vector<pair<int, int>>& ops) {
    Side left, right;  // left: leftmost book on top; right: rightmost book on top
    vector<int> answers;
    for (auto [code, x] : ops) {
        if (code == 1) left.push(x);
        else if (code == 2) right.push(x);
        else if (code == 3) {
            if (left.empty()) {
                refill(right, left);
                int moved = left.val.size();  // viz: split
                (void)moved;
            }
            left.pop();
        } else if (code == 4) {
            if (right.empty()) {
                refill(left, right);
                int moved = right.val.size();  // viz: split
                (void)moved;
            }
            right.pop();
        } else {
            int best = -1;
            if (!left.empty()) best = left.top();
            if (!right.empty() && right.top() > best) best = right.top();
            answers.push_back(best);  // viz: answer
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<int, int>> ops(q);
    for (auto& [code, x] : ops) {
        cin >> code;
        x = 0;
        if (code <= 2) cin >> x;
    }
    vector<int> answers = runTrolley(ops);
    string out;
    for (int v : answers) { out += to_string(v); out += '\n'; }
    cout << out;
    return 0;
}
