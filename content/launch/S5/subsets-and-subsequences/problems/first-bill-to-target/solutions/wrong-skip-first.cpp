#include <bits/stdc++.h>
using namespace std;

// Wrong: tries "skip note i" before "take note i". It still finds a correct way to pay k,
// but not the first one in the take-first order the statement asks for.
bool findFirst(const vector<int>& a, int i, int sum, int k, vector<int>& cur) {
    if (i == (int)a.size()) return sum == k;
    if (findFirst(a, i + 1, sum, k, cur)) return true;
    cur.push_back(i + 1);
    if (findFirst(a, i + 1, sum + a[i], k, cur)) return true;
    cur.pop_back();
    return false;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> a(n);
        for (int& x : a) cin >> x;
        vector<int> cur;
        if (findFirst(a, 0, 0, k, cur)) {
            for (size_t j = 0; j < cur.size(); j++) cout << (j ? " " : "") << cur[j];
            cout << '\n';
        } else {
            cout << "-1\n";
        }
    }
    return 0;
}
