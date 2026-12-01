#include <bits/stdc++.h>
using namespace std;

struct MarkCount {
    int mark;
    int count;
};

// Return the mark that appears most often, and how many times.
// On a tie, return the smallest such mark.
MarkCount mostCommonMark(const vector<int>& marks) {
    // TODO: your code here
    return {0, 0};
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
