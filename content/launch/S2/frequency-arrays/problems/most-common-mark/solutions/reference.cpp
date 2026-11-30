#include <bits/stdc++.h>
using namespace std;

struct MarkCount {
    int mark;
    int count;
};

// Marks are 0 to 100, so 101 boxes. Then walk the boxes from small to large
// and keep the first box with the biggest count: strict > keeps the smallest mark on a tie.
MarkCount mostCommonMark(const vector<int>& marks) {
    vector<int> cnt(101, 0);
    for (int i = 0; i < (int)marks.size(); i++) {
        int x = marks[i];
        cnt[x]++;  // viz: count
    }
    int best = 0;
    for (int v = 1; v <= 100; v++) {
        if (cnt[v] > cnt[best]) {
            best = v;  // viz: better
        }
    }
    return {best, cnt[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> marks(n);
    for (int i = 0; i < n; i++) cin >> marks[i];
    MarkCount r = mostCommonMark(marks);
    cout << r.mark << ' ' << r.count << '\n';
    return 0;
}
