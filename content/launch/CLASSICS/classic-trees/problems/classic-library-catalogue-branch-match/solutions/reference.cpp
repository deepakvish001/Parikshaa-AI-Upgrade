#include <bits/stdc++.h>
using namespace std;

vector<int> flatten(const vector<int>& val, const vector<int>& left, const vector<int>& right) {
    vector<int> out, st = {1};
    while (!st.empty()) {
        int x = st.back();
        st.pop_back();
        if (x == 0) { out.push_back(20001); continue; }
        out.push_back(val[x]);
        st.push_back(right[x]);
        st.push_back(left[x]);
    }
    return out;
}

// Cards are 1..n and 1..m, card 1 is the top, 0 means no card. Return 1 or 0.
int isBranch(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right,
             int m, const vector<int>& sval, const vector<int>& sleft, const vector<int>& sright) {
    vector<int> text = flatten(val, left, right), pat = flatten(sval, sleft, sright);
    vector<int> fail(pat.size(), 0);
    int k = 0;
    for (int i = 1; i < (int)pat.size(); i++) {
        while (k && pat[i] != pat[k]) k = fail[k - 1];
        if (pat[i] == pat[k]) k++;
        fail[i] = k;
    }
    int got = 0;
    for (int x : text) {
        while (got && x != pat[got]) got = fail[got - 1];
        if (x == pat[got]) got++;  // viz: hit
        if (got == (int)pat.size()) return 1;
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n + 1), al(n + 1), ar(n + 1), b(m + 1), bl(m + 1), br(m + 1);
    for (int i = 1; i <= n; i++) cin >> a[i] >> al[i] >> ar[i];
    for (int i = 1; i <= m; i++) cin >> b[i] >> bl[i] >> br[i];
    cout << isBranch(n, a, al, ar, m, b, bl, br) << '\n';
    return 0;
}
