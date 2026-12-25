#include <bits/stdc++.h>
using namespace std;

// ops[i] is '+' or '-'; prices[i] is 0 for '-'. Return {amount, items, wrong removals}.
array<long long, 3> billSummary(const vector<char>& ops, const vector<int>& codes, const vector<int>& prices) {
    unordered_map<int, vector<int>> stacks;
    long long items = 0, wrong = 0;
    int amount = 0;
    for (size_t i = 0; i < ops.size(); i++) {
        if (ops[i] == '+') {
            stacks[codes[i]].push_back(prices[i]);
            amount += prices[i];  // viz: scan
            items++;
            continue;
        }
        auto it = stacks.find(codes[i]);
        if (it == stacks.end() || it->second.empty()) {
            wrong++;  // viz: bad
            continue;
        }
        amount -= it->second.back();  // viz: back
        it->second.pop_back();
        items--;
    }
    return {amount, items, wrong};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<char> ops(n);
    vector<int> codes(n), prices(n, 0);
    for (int i = 0; i < n; i++) {
        cin >> ops[i] >> codes[i];
        if (ops[i] == '+') cin >> prices[i];
    }
    auto result = billSummary(ops, codes, prices);
    cout << result[0] << ' ' << result[1] << ' ' << result[2] << '\n';
    return 0;
}
