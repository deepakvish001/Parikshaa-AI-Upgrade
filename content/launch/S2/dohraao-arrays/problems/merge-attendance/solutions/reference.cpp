#include <bits/stdc++.h>
using namespace std;

// a and b are increasing with no repeats. Return every roll number of either list, increasing, each once.
vector<int> mergeLists(const vector<int>& a, const vector<int>& b) {
    int i = 0;
    int j = 0;
    vector<int> merged;
    while (i < (int)a.size() && j < (int)b.size()) {
        if (a[i] < b[j]) {
            merged.push_back(a[i]);  // viz: take-a
            i++;
        } else if (a[i] > b[j]) {
            merged.push_back(b[j]);  // viz: take-b
            j++;
        } else {
            merged.push_back(a[i]);  // viz: both
            i++;
            j++;
        }
    }
    while (i < (int)a.size()) {
        merged.push_back(a[i]);  // viz: rest-a
        i++;
    }
    while (j < (int)b.size()) {
        merged.push_back(b[j]);  // viz: rest-b
        j++;
    }
    return merged;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    vector<int> merged = mergeLists(a, b);
    string out;
    for (int k = 0; k < (int)merged.size(); k++) {
        if (k > 0) out += ' ';
        out += to_string(merged[k]);
    }
    cout << out << '\n';
    return 0;
}
