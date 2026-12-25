#include <bits/stdc++.h>
using namespace std;

// names are in the order the students come. Return one number for each.
vector<int> lettersTyped(const vector<string>& names) {
    vector<array<int, 26>> child(1);
    child[0].fill(0);
    vector<int> pass(1, 0);
    for (const string& name : names) {
        int node = 0;
        for (char ch : name) {
            if (!child[node][ch - 'a']) {
                child[node][ch - 'a'] = child.size();
                child.push_back({});
                pass.push_back(0);
            }
            node = child[node][ch - 'a'];
            pass[node]++;
        }
    }
    vector<int> typed;
    for (const string& name : names) {
        int node = 0, stop = 0;
        for (size_t i = 0; i < name.size(); i++) {
            node = child[node][name[i] - 'a'];
            pass[node]--;
            if (!stop && pass[node] == 0) stop = i + 1;
        }
        typed.push_back(stop ? stop : (int)name.size());  // viz: serve
    }
    return typed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    for (auto& s : names) cin >> s;
    vector<int> typed = lettersTyped(names);
    for (int i = 0; i < n; i++) cout << typed[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
