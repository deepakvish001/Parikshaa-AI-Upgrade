#include <bits/stdc++.h>
using namespace std;

string hidden_;
int asked_ = 0;

int ask(const vector<int>& group) {
    if (++asked_ > 256) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    vector<char> seen(hidden_.size() + 1, 0);
    int kings = 0;
    for (int box : group) {
        if (!seen[box] && hidden_[box - 1] == '1') kings++;
        seen[box] = 1;
    }
    return kings;
}

// the kings of a plan with replies.size() questions, as a list of 0 and 1
vector<int> decode(const vector<int>& replies) {
    if (replies.size() == 1) return replies;
    int half = replies.size() / 2, second = replies[1], extras = 0;
    vector<int> x(half), y(half), extra;
    y[0] = second;
    for (int i = 1; i < half; i++) {
        int rest = replies[2 * i] + replies[2 * i + 1] - second;
        extra.push_back(rest % 2);
        extras += rest % 2;
        x[i] = rest / 2;
        y[i] = replies[2 * i] - rest / 2 - rest % 2;
    }
    x[0] = replies[0] - second - extras;
    vector<int> all = decode(x), right = decode(y);
    all.insert(all.end(), right.begin(), right.end());
    all.insert(all.end(), extra.begin(), extra.end());
    return all;
}

// Return a string of n characters, 1 for a king. Call ask(list of box numbers) at most 256 times.
string findKings(int n) {
    string found(n, '0');
    vector<array<int, 3>> open;
    vector<int> everybody;
    for (int b = 1; b <= n; b++) everybody.push_back(b);
    open.push_back({1, n, ask(everybody)});
    while (!open.empty()) {
        auto [from, to, kings] = open.back();
        open.pop_back();
        if (kings == 0) continue;
        if (kings == to - from + 1) {
            for (int b = from; b <= to; b++) found[b - 1] = '1';
            continue;
        }
        int middle = (from + to) / 2;
        vector<int> group;
        for (int b = from; b <= middle; b++) group.push_back(b);
        int left = ask(group);
        open.push_back({from, middle, left});
        open.push_back({middle + 1, to, kings - left});
    }
    return found;
    vector<vector<int>> plan = {{1}};
    int size = 1;
    while (size < n) {
        vector<vector<int>> bigger;
        int rows = plan.size();
        for (int i = 0; i < rows; i++) {
            vector<int> first, other;
            if (i == 0) {
                for (int b = 1; b < 2 * size + rows; b++) first.push_back(b);
                for (int b : plan[0]) other.push_back(b + size);
            } else {
                vector<char> inside(size + 1, 0);
                first = other = plan[i];
                for (int b : plan[i]) {
                    first.push_back(b + size);
                    inside[b] = 1;
                }
                first.push_back(2 * size + i);
                for (int b = 1; b <= size; b++)
                    if (!inside[b]) other.push_back(b + size);
            }
            bigger.push_back(first);
            bigger.push_back(other);
        }
        size = 2 * size + rows - 1;
        plan = bigger;
    }
    vector<int> replies;
    for (const auto& row : plan) {
        vector<int> group;
        for (int box : row)
            if (box <= n) group.push_back(box);
        replies.push_back(ask(group));  // viz: ask
    }
    vector<int> all = decode(replies);
    string kings;
    for (int i = 0; i < n; i++) kings += char('0' + all[i]);
    return kings;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n >> hidden_;
    cout << findKings(n) << '\n';
    return 0;
}
