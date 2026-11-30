#include <bits/stdc++.h>
using namespace std;

// Returns true if the notes a[i..] can add to sum and reach exactly k.
// cur holds the 1-based indices taken so far (passed by reference: one shared vector).
// On true, cur is left holding the answer.
bool findFirst(const vector<int>& a, int i, int sum, int k, vector<int>& cur) {
    if (i == (int)a.size()) {
        bool ok = (sum == k);  // viz: leaf
        return ok;
    }
    // Take note i first.
    cur.push_back(i + 1);
    if (findFirst(a, i + 1, sum + a[i], k, cur)) {
        return true;  // viz: keep
    }
    // Taking it did not work: undo, then try skipping it.
    cur.pop_back();  // viz: undo
    return findFirst(a, i + 1, sum, k, cur);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> a(n);
        for (int& x : a) cin >> x;
        vector<int> cur;
        if (findFirst(a, 0, 0, k, cur)) {
            for (size_t j = 0; j < cur.size(); j++) {
                if (j) out += ' ';
                out += to_string(cur[j]);
            }
            out += '\n';
        } else {
            out += "-1\n";
        }
    }
    cout << out;
    return 0;
}
