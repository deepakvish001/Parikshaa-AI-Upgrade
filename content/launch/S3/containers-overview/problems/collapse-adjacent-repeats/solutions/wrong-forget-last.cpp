#include <bits/stdc++.h>
using namespace std;

// Bug: keeps the current run in 2 variables and saves it only when a different value arrives.
// The last run never meets a different value, so it is never saved.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<pair<int, int>> runs;
    int cur = -1, count = 0;
    for (int i = 0; i < n; i++) {
        int v;
        if (scanf("%d", &v) != 1) return 0;
        if (v == cur) {
            count++;
        } else {
            if (count > 0) runs.push_back({cur, count});
            cur = v;
            count = 1;
        }
    }
    string values, counts;
    for (const auto& [value, c] : runs) {
        values += to_string(value) + ' ';
        counts += to_string(c) + ' ';
    }
    if (!values.empty()) values.back() = '\n'; else values = "\n";
    if (!counts.empty()) counts.back() = '\n'; else counts = "\n";
    fwrite(values.data(), 1, values.size(), stdout);
    fwrite(counts.data(), 1, counts.size(), stdout);
    return 0;
}
