#include <bits/stdc++.h>
using namespace std;

// Return {asha, bala, first, second} for s = 1..n.
array<int, 4> ringOutcomes(int n, const vector<int>& A, const vector<int>& B) {
    vector<char> winA(n + 1, 0), winB(n + 1, 0);
    array<int, 4> out{0, 0, 0, 0};
    for (int s = 1; s <= n; s++) {
        for (int x : {*min_element(A.begin(), A.end()), *max_element(A.begin(), A.end())}) if (x <= s && !winB[s - x]) winA[s] = 1;
        for (int x : {*min_element(B.begin(), B.end()), *max_element(B.begin(), B.end())}) if (x <= s && !winA[s - x]) winB[s] = 1;
        int kind = winA[s] ? (winB[s] ? 2 : 0) : (winB[s] ? 1 : 3);
        out[kind]++;  // viz: s
    }
    return out;
}

int main() {
    int n, p, q;
    cin >> n >> p;
    vector<int> A(p);
    for (int& x : A) cin >> x;
    cin >> q;
    vector<int> B(q);
    for (int& x : B) cin >> x;
    array<int, 4> out = ringOutcomes(n, A, B);
    cout << out[0] << ' ' << out[1] << ' ' << out[2] << ' ' << out[3] << '\n';
    return 0;
}
