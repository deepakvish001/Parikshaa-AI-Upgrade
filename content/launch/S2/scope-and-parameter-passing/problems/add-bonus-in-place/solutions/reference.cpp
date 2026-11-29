#include <bits/stdc++.h>
using namespace std;

// marks is a reference (&) to main's vector. Decide with the OLD mark,
// then change it and count it. Return how many changed.
int addBonus(vector<int>& marks) {
    int changed = 0;
    int n = marks.size();
    for (int i = 0; i < n; i++) {
        if (marks[i] < 40) {
            marks[i] += 5;
            changed++;  // viz: bonus
        }
    }
    return changed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> marks(n);
    for (int i = 0; i < n; i++) cin >> marks[i];
    int changed = addBonus(marks);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(marks[i]);
    }
    out += '\n';
    out += to_string(changed);
    out += '\n';
    cout << out;
    return 0;
}
