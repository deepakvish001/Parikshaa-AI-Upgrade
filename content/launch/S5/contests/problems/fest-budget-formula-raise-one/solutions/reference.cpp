#include <bits/stdc++.h>
using namespace std;

// Return {largest increase, position of that number counted from 1}.
pair<long long, int> bestRaise(const string& s) {
    vector<int> kind, left, right, nodes;
    vector<long long> val;
    vector<char> ops;
    auto node = [&](int k, long long v, int a, int b) {
        kind.push_back(k);
        val.push_back(v);
        left.push_back(a);
        right.push_back(b);
        nodes.push_back(kind.size() - 1);
    };
    auto apply = [&]() {
        int k = ops.back() == '+' ? 1 : 2;
        ops.pop_back();
        int b = nodes.back();
        nodes.pop_back();
        int a = nodes.back();
        nodes.pop_back();
        node(k, k == 1 ? val[a] + val[b] : val[a] * val[b], a, b);
    };
    long long number = 0;
    for (size_t i = 0; i < s.size(); i++) {
        char c = s[i];
        if (isdigit(c)) {
            number = number * 10 + (c - '0');
            if (i + 1 == s.size() || !isdigit(s[i + 1])) {
                node(0, number, 0, 0);
                number = 0;
            }
        } else if (c == '(') {
            ops.push_back(c);
        } else if (c == ')') {
            while (ops.back() != '(') apply();
            ops.pop_back();
        } else {
            while (!ops.empty() && ops.back() != '(' && (ops.back() == '*' || c == '+')) apply();
            ops.push_back(c);
        }
    }
    while (!ops.empty()) apply();
    int m = kind.size();
    vector<long long> mult(m, 0);
    mult[m - 1] = 1;
    for (int v = m - 1; v >= 0; v--) {
        int a = left[v], b = right[v];
        if (kind[v] == 1) {
            mult[a] = mult[b] = mult[v];  // viz: plus
        } else if (kind[v] == 2) {
            mult[a] = mult[v] * val[b], mult[b] = mult[v] * val[a];  // viz: times
        }
    }
    long long best = 0;
    int at = 0, seen = 0;
    for (int v = 0; v < m; v++) {
        if (kind[v] != 0) continue;
        seen++;
        if (mult[v] > best) best = mult[v], at = seen;
    }
    return {best, at};
}

int main() {
    string s;
    cin >> s;
    auto [best, at] = bestRaise(s);
    cout << best << ' ' << at << '\n';
    return 0;
}
