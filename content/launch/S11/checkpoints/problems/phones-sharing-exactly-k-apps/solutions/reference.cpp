#include <bits/stdc++.h>
using namespace std;

// phones[i] is the app set of phone i as a bit mask. Return one count for each phone.
vector<long long> sharedExactly(int n, int m, int k, const vector<int>& phones) {
    int size = 1 << m;
    vector<long long> table(size, 0), answer(n);
    for (int x : phones) table[x]++;
    for (int j = 0; j < m; j++)
        for (int s = 0; s < size; s++)
            if (!(s >> j & 1)) table[s] += table[s | 1 << j];  // viz: up
    long long choose[20][20] = {};
    for (int a = 0; a <= m; a++) {
        choose[a][0] = 1;
        for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
    }
    for (int s = 0; s < size; s++) {
        int c = __builtin_popcount(s);
        table[s] *= c >= k ? ((c - k) % 2 ? -choose[c][k] : choose[c][k]) : 0;
    }
    for (int j = 0; j < m; j++)
        for (int s = 0; s < size; s++)
            if (s >> j & 1) table[s] += table[s ^ 1 << j];  // viz: down
    for (int i = 0; i < n; i++) answer[i] = table[phones[i]] - (__builtin_popcount(phones[i]) == k);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> phones(n);
    for (int& x : phones) cin >> x;
    for (long long v : sharedExactly(n, m, k, phones)) cout << v << ' ';
    cout << '\n';
    return 0;
}
