#include <bits/stdc++.h>
using namespace std;

// Off by one: subtracts pre[s - take + 1], so it adds up only the top take - 1 slips.
vector<long long> pre(1, 0);

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        char c;
        cin >> c;
        if (c == '+') {
            long long x;
            cin >> x;
            pre.push_back(pre.back() + x);
        } else if (c == '-') {
            if (pre.size() > 1) pre.pop_back();
        } else {
            long long k;
            cin >> k;
            long long s = (long long)pre.size() - 1;
            long long take = min(k, s);
            long long ans = take == 0 ? 0 : pre[s] - pre[s - take + 1];
            out += to_string(ans);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
