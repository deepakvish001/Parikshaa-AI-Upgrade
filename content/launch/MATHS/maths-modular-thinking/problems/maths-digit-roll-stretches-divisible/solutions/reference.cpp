#include <bits/stdc++.h>
using namespace std;

long long countStretches(const string& s, long long k) {
    int n = s.size();
    long long m = k;
    int twos = 0, fives = 0;
    while (m % 2 == 0) { m /= 2; twos++; }
    while (m % 5 == 0) { m /= 5; fives++; }
    long long tail = k / m;
    int c = twos > fives ? twos : fives;
    int longFrom = c > 1 ? c : 1;
    vector<long long> suf(n + 1, 0);
    long long power = 1 % m;
    for (int i = n - 1; i >= 0; i--) {
        suf[i] = ((s[i] - '0') * power + suf[i + 1]) % m;
        power = power * 10 % m;
    }
    unordered_map<long long, int> seen;
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        if (r >= longFrom) seen[suf[r - longFrom]]++;
        long long value = 0, place = 1;
        for (int length = 1; length <= c && length <= r; length++) {
            value = (value + (s[r - length] - '0') * place) % k;
            place = place * 10 % k;
            if (length < longFrom && value == 0) total++;
        }
        if (r >= longFrom && value % tail == 0) {  // viz: end
            auto it = seen.find(suf[r]);
            if (it != seen.end()) total += it->second;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    long long k;
    cin >> s >> k;
    cout << countStretches(s, k) << '\n';
    return 0;
}
