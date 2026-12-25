#include <bits/stdc++.h>
using namespace std;

// Return {result, fewest changes, then one answer for every member in order}.
vector<int> lockedChanges(const string& motion) {
    vector<int> value, needK;
    vector<vector<int>> kids;
    vector<int> stack;
    int number = 0, len = motion.size();
    for (int i = 0; i < len; i++) {
        char ch = motion[i];
        if (isdigit(ch)) {
            number = number * 10 + (ch - '0');
            if (i + 1 < len && (isdigit(motion[i + 1]) || motion[i + 1] == '(')) continue;
            if (!stack.empty()) kids[stack.back()].push_back(value.size());
            value.push_back(number);
            needK.push_back(0);
            kids.emplace_back();
            number = 0;
        } else if (ch == '(') {
            if (!stack.empty()) kids[stack.back()].push_back(value.size());
            stack.push_back(value.size());
            value.push_back(0);
            needK.push_back(number);
            kids.emplace_back();
            number = 0;
        } else if (ch == ')') {
            stack.pop_back();
        }
    }
    int total = value.size();
    const int huge = 1000000000;
    vector<int> cost(total, 1), take(total, 0), spare(total, huge);
    for (int v = total - 1; v >= 0; v--) {
        if (kids[v].empty()) continue;
        int yes = 0;
        for (int c : kids[v]) yes += value[c];
        value[v] = yes >= needK[v];
        take[v] = value[v] ? yes - needK[v] + 1 : needK[v] - yes;
        vector<int> same, other;
        for (int c : kids[v]) (value[c] == value[v] ? same : other).push_back(c);
        stable_sort(same.begin(), same.end(), [&](int a, int b) { return cost[a] < cost[b]; });
        int sum = 0;
        for (int r = 0; r < take[v]; r++) sum += cost[same[r]];
        cost[v] = sum;
        if ((int)same.size() > take[v]) spare[v] = cost[same[take[v]]];
        same.insert(same.end(), other.begin(), other.end());
        kids[v] = same;
    }
    vector<int> limit(total, huge), plus(total, 0), out = {value[0], cost[0]};
    for (int v = 0; v < total; v++) {
        if (kids[v].empty()) {
            int best = limit[v] + plus[v];
            out.push_back(best < huge / 2 ? best : -1);
            continue;
        }
        for (int r = 0; r < (int)kids[v].size(); r++) {
            int c = kids[v][r];
            if (r < take[v]) {
                int more = cost[v] - cost[c];
                limit[c] = min(spare[v], limit[v] - more), plus[c] = plus[v] + more;  // viz: chosen
            } else {
                limit[c] = 0, plus[c] = cost[0];  // viz: free
            }
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string motion;
    cin >> motion;
    vector<int> out = lockedChanges(motion);
    cout << out[0] << ' ' << out[1] << '\n';
    for (size_t i = 2; i < out.size(); i++) cout << out[i] << (i + 1 < out.size() ? ' ' : '\n');
    return 0;
}
