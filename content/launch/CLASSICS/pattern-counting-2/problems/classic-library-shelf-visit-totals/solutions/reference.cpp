#include <bits/stdc++.h>
using namespace std;

// Return {name, total} pairs, sorted by name.
vector<pair<string, long long>> visitTotals(int n, const vector<long long>& visits, const vector<string>& names) {
    map<string, long long> total;
    for (int i = 0; i < n; i++) {
        const string& name = names[i];
        for (size_t end = 1; end <= name.size(); end++) {
            if (end == name.size() || name[end] == '.') {
                total[name.substr(0, end)] += visits[i];  // viz: add
            }
        }
    }
    return vector<pair<string, long long>>(total.begin(), total.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> visits(n);
    vector<string> names(n);
    for (int i = 0; i < n; i++) cin >> visits[i] >> names[i];
    for (auto& [name, value] : visitTotals(n, visits, names)) cout << value << ' ' << name << '\n';
    return 0;
}
