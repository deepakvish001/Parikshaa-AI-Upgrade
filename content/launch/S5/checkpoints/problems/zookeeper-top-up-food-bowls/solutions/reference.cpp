#include <bits/stdc++.h>
using namespace std;

// Return the grams recorded by the actions of type 2.
vector<int> bowlLog(const vector<int>& kind, const vector<int>& a, const vector<int>& b) {
    vector<int> grams, extra, taken;
    for (size_t i = 0; i < kind.size(); i++) {
        if (kind[i] == 1) {  // viz: action
            grams.push_back(a[i]);
            extra.push_back(0);
        } else if (kind[i] == 2) {
            if (grams.empty()) {
                taken.push_back(-1);
                continue;
            }
            int carry = extra.back();
            extra.pop_back();
            taken.push_back(grams.back() + carry);
            grams.pop_back();
            if (!extra.empty()) extra.back() += carry;
        } else if (!grams.empty()) {
            extra.back() += b[i];
            if (a[i] < (int)extra.size()) extra[extra.size() - 1 - a[i]] -= b[i];
        }
    }
    return taken;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> kind(q), a(q, 0), b(q, 0);
    for (int i = 0; i < q; i++) {
        cin >> kind[i];
        if (kind[i] != 2) cin >> a[i];
        if (kind[i] == 3) cin >> b[i];
    }
    for (int x : bowlLog(kind, a, b)) cout << x << '\n';
    return 0;
}
