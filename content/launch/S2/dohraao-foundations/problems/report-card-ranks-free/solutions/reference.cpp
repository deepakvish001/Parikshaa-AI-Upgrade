#include <bits/stdc++.h>
using namespace std;

const int MAX_MARK = 100;

vector<int> ranksOf(const vector<int> &marks) {
    // cnt[v]: how many students got exactly v marks.
    vector<int> cnt(MAX_MARK + 2, 0);
    for (size_t k = 0; k < marks.size(); k++) {
        cnt[marks[k]] += 1;  // viz: count
    }
    // more[v]: how many students got more than v marks (a suffix sum of cnt).
    vector<int> more(MAX_MARK + 2, 0);
    for (int v = MAX_MARK - 1; v >= 0; v--) {
        more[v] = more[v + 1] + cnt[v + 1];
    }
    // Rank = 1 + the number of students with strictly more marks.
    vector<int> ranks;
    for (size_t k = 0; k < marks.size(); k++) {
        ranks.push_back(1 + more[marks[k]]);  // viz: rank
    }
    return ranks;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> marks(n);
    for (int k = 0; k < n; k++) cin >> marks[k];
    vector<int> ranks = ranksOf(marks);
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(ranks[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}
