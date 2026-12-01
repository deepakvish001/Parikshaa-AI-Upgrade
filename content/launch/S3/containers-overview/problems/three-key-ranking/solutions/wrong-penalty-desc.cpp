#include <bits/stdc++.h>
using namespace std;

// Bug: negates the penalty as well as solved, so among teams with the same solved count
// the one with MORE penalty is ranked higher.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<tuple<int, int, string>> rows(n);
    for (auto& [a, b, name] : rows) {
        int solved, penalty;
        cin >> solved >> penalty >> name;
        a = -solved;
        b = -penalty;
    }
    sort(rows.begin(), rows.end());
    string out;
    for (const auto& [a, b, name] : rows) out += name + '\n';
    cout << out;
    return 0;
}
