#include <bits/stdc++.h>
using namespace std;

// up[i] for i = 2..n; kind[0] is about part 1. Return {value, flips}.
pair<int, int> fewestSwitches(int n, const vector<int>& up, const string& kind) {
    const int FAR = 1000000000;
    vector<int> total0(n + 1, 0), total1(n + 1, 0), least0(n + 1, FAR), least1(n + 1, FAR);
    int zero = 0, one = 0;
    for (int v = n; v >= 1; v--) {
        char c = kind[v - 1];
        if (c == 'A') { zero = least0[v]; one = total1[v]; }
        else if (c == 'O') { zero = total0[v]; one = least1[v]; }
        else { zero = c == '0' ? 0 : 1; one = 1 - zero; }
        if (v > 1) {
            int p = up[v];
            total0[p] += zero;  // viz: give
            total1[p] += one;
            least0[p] = std::min(least0[p], zero);
            least1[p] = std::min(least1[p], one);
        }
    }
    if (zero == 0) return {0, one};
    return {1, zero};
}

int main() {
    int n;
    cin >> n;
    vector<int> up(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> up[i];
    string kind;
    cin >> kind;
    auto [value, flips] = fewestSwitches(n, up, kind);
    cout << value << ' ' << flips << '\n';
    return 0;
}
