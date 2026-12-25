#include <bits/stdc++.h>
using namespace std;

// Return the total of every element; a map keeps the names in alphabetical order.
map<string, long long> atomCounts(const string& formula) {
    map<string, long long> total;
    vector<long long> outer{1};
    long long pending = 1;
    int i = (int)formula.size() - 1;
    while (i >= 0) {
        int j = i;
        if (isdigit(formula[i])) {
            while (j > 0 && isdigit(formula[j - 1])) j--;
            pending = stoll(formula.substr(j, i - j + 1));
        } else if (formula[i] == ')') {
            outer.push_back(outer.back() * pending);  // viz: open
            pending = 1;
        } else if (formula[i] == '(') {
            outer.pop_back();  // viz: close
            pending = 1;
        } else {
            while (islower(formula[j])) j--;
            string name = formula.substr(j, i - j + 1);
            total[name] += outer.back() * pending;  // viz: atom
            pending = 1;
        }
        i = j - 1;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string formula;
    cin >> formula;
    for (const auto& entry : atomCounts(formula)) cout << entry.first << ' ' << entry.second << '\n';
    return 0;
}
