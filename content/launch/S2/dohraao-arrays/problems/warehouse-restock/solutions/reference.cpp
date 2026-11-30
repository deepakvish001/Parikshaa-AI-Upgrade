#include <bits/stdc++.h>
using namespace std;

const int MAX_ID = 1000;
int total[MAX_ID + 1];
bool seen[MAX_ID + 1];

// Add up the quantity of every id, then list the ids that appeared with a total below r.
vector<int> restockList(const vector<int>& ids, const vector<int>& qty, long long r) {
    for (int k = 0; k < (int)ids.size(); k++) {
        int itemId = ids[k];
        total[itemId] += qty[k];  // viz: add
        seen[itemId] = true;
    }
    vector<int> low;
    for (int itemId = 1; itemId <= MAX_ID; itemId++) {
        if (seen[itemId]) {
            if (total[itemId] < r) low.push_back(itemId);
            total[itemId] = 0;  // reset this box for the next test
            seen[itemId] = false;
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long r;
        cin >> n >> r;
        vector<int> ids(n), qty(n);
        for (int k = 0; k < n; k++) cin >> ids[k] >> qty[k];
        vector<int> low = restockList(ids, qty, r);
        string line;
        for (int k = 0; k < (int)low.size(); k++) {
            if (k > 0) line += ' ';
            line += to_string(low[k]);
        }
        if (low.empty()) line = "OK";
        out += line + '\n';  // viz: print
    }
    cout << out;
    return 0;
}
