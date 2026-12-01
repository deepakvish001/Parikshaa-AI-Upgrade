#include <bits/stdc++.h>
using namespace std;

// Slow idea (right answers, too slow): the queue-from-two-stacks trick, copied as it is. When one
// stack is empty, ALL books of the other stack are moved over. For a queue that is fine, but here
// removals can switch sides: left, right, left, right... and every switch moves the whole row.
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

void moveAll(Side& src, Side& dst) {
    for (int i = (int)src.val.size() - 1; i >= 0; i--) dst.push(src.val[i]);
    src.val.clear();
    src.mx.clear();
}

vector<int> runTrolley(const vector<pair<int, int>>& ops) {
    Side left, right;
    vector<int> answers;
    for (auto [code, x] : ops) {
        if (code == 1) left.push(x);
        else if (code == 2) right.push(x);
        else if (code == 3) {
            if (left.empty()) moveAll(right, left);
            left.pop();
        } else if (code == 4) {
            if (right.empty()) moveAll(left, right);
            right.pop();
        } else {
            int best = -1;
            if (!left.empty()) best = left.top();
            if (!right.empty() && right.top() > best) best = right.top();
            answers.push_back(best);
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
