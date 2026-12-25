#include <bits/stdc++.h>
using namespace std;

// days[i] is a number of nights. Return the count of clean records for each, modulo 998244353.
vector<long long> countRecords(const vector<int>& days) {
    const long long mod = 998244353;
    int top = *max_element(days.begin(), days.end());
    vector<long long> total(top + 1);
    long long a = 1, b = 0, c = 0, d = 0, e = 0, f = 0;
    for (int night = 0; night <= top; night++) {
        static long long previous = 0;
        total[night] = (a + b + c + night * previous) % mod;
        previous = (a + b + c) % mod;
        long long clean = a + b + c;
        long long missed = d + e + f;
        f = e;
        e = d;
        d = (clean + missed) % mod;
        c = b;
        b = a;
        a = clean % mod;
    }
    vector<long long> answer;
    for (int n : days) answer.push_back(total[n]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> days(q);
    for (int& v : days) cin >> v;
    vector<long long> answer = countRecords(days);
    for (int i = 0; i < q; i++) cout << answer[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}
