#include <bits/stdc++.h>
using namespace std;

// each report is {len, start, end, best} of one block, in order
long long longestStretch(const vector<array<int, 4>>& reports) {
    int run = 0; long long answer = 0;
    for (const auto& [size, start, end, best] : reports) {
        answer = max({answer, (long long)(run + start), (long long)best});  // viz: join
        run = start == size ? run + size : end;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<array<int, 4>> reports(m);
    for (auto& r : reports) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << longestStretch(reports) << '\n';
    return 0;
}
