#include <bits/stdc++.h>
using namespace std;

// a is sorted. Adds to out every distinct way to finish cur with items from
// a[start..] whose prices add up to exactly left, in dictionary order.
// cur and out are passed by reference: one shared vector each.
void buildBundles(const vector<int>& a, int start, int left, vector<int>& cur, vector<string>& out) {
    if (left == 0) {
        string line;
        for (size_t j = 0; j < cur.size(); j++) {
            if (j) line += ' ';
            line += to_string(cur[j]);
        }
        out.push_back(line);  // viz: found
        return;
    }
    for (int i = start; i < (int)a.size(); i++) {
        if (i > start && a[i] == a[i - 1]) {
            continue;  // viz: skip
        }
        if (a[i] > left) {
            break;  // viz: stop
        }
        cur.push_back(a[i]);
        buildBundles(a, i + 1, left - a[i], cur, out);
        cur.pop_back();
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    sort(a.begin(), a.end());
    vector<int> cur;
    vector<string> out;
    buildBundles(a, 0, k, cur, out);
    string res;
    for (const string& line : out) {
        res += line;
        res += '\n';
    }
    res += to_string(out.size());
    res += '\n';
    cout << res;
    return 0;
}
