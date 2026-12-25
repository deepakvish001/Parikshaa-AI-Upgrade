#include <bits/stdc++.h>
using namespace std;

// ops holds (type, w): type 0 put w, 1 top, 2 heavy, 3 light. Return the reports.
vector<int> palletPile(const vector<pair<int, int>>& ops) {
    vector<int> weight, stack, out;
    vector<char> gone;
    priority_queue<pair<int, int>> big;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> small;
    for (auto& [type, w] : ops) {
        if (type == 0) {
            int i = weight.size();
            weight.push_back(w);
            gone.push_back(0);
            stack.push_back(i);
            big.push({w, -i});
            small.push({w, i});
            continue;
        }
        while (!stack.empty() && gone[stack.back()]) stack.pop_back();
        if (stack.empty()) {
            out.push_back(-1);
            continue;
        }
        int i;
        if (type == 1) {
            i = stack.back();
            stack.pop_back();
        } else if (type == 2) {
            while (gone[-big.top().second]) big.pop();
            i = -big.top().second;
            big.pop();
        } else {
            while (gone[small.top().second]) small.pop();
            i = small.top().second;
            small.pop();
        }
        gone[i] = 1;
        out.push_back(weight[i]);  // viz: take
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<int, int>> ops(q, {0, 0});
    for (auto& [type, w] : ops) {
        string word;
        cin >> word;
        if (word == "put") cin >> w;
        else type = word == "top" ? 1 : word == "heavy" ? 2 : 3;
    }
    vector<int> out = palletPile(ops);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
