#include <bits/stdc++.h>
using namespace std;

// paths u[i] -> v[i]; s: start bed of each day; questions (l[j], r[j]).
string relayWinners(int n, const vector<int>& u, const vector<int>& v, const vector<int>& s,
                    const vector<int>& l, const vector<int>& r) {
    vector<vector<int>> out(n + 1);
    for (size_t i = 0; i < u.size(); i++) out[u[i]].push_back(v[i]);
    vector<int> code(n + 1, 0);
    for (int bed = n; bed >= 1; bed--) {
        int both = 3;
        for (int x : out[bed]) both &= code[x];
        code[bed] = out[bed].empty() ? 2 : 3 ^ both;  // viz: bed
    }
    int d = s.size();
    vector<int> day(d), flips(d + 1, 0), stop(d + 1, d);
    for (int i = 0; i < d; i++) {
        day[i] = code[s[i]];
        flips[i + 1] = flips[i] + (day[i] == 1);
    }
    for (int i = d - 1; i >= 0; i--) stop[i] = (day[i] == 0 || day[i] == 3) ? i : stop[i + 1];
    string answer;
    for (size_t j = 0; j < l.size(); j++) {
        int first = l[j] - 1, p = stop[first], value = 0;
        while (p < r[j] && stop[p + 1] < r[j]) p = stop[p + 1];
        if (p < r[j]) value = day[p] & 1;
        else p = r[j];
        answer += (value + flips[p] - flips[first]) % 2 ? '1' : '0';
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d, q;
    cin >> n >> m >> d >> q;
    vector<int> u(m), v(m), s(d), l(q), r(q);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    for (int& x : s) cin >> x;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i];
    cout << relayWinners(n, u, v, s, l, r) << '\n';
    return 0;
}
