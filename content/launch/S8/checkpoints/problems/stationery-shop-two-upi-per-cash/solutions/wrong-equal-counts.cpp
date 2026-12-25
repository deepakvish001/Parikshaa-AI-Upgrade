#include <bits/stdc++.h>
using namespace std;

// Return {length, start} of the longest stretch with twice as many U as C.
pair<int, int> fairStretch(const string& log) {
    int n = log.size();
    vector<int> first(3 * n + 1, -1);
    int total = 2 * n, best = 0, start = 0;
    first[total] = 0;
    for (int i = 1; i <= n; i++) {
        total += log[i - 1] == 'U' ? 1 : -1;
        if (first[total] < 0) first[total] = i;  // viz: bill
        else if (i - first[total] > best) {
            best = i - first[total];
            start = first[total] + 1;
        }
    }
    return {best, start};
}

int main() {
    string log;
    cin >> log;
    auto [length, start] = fairStretch(log);
    cout << length << ' ' << start << '\n';
    return 0;
}
