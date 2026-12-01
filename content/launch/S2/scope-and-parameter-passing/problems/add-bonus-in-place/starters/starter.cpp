#include <bits/stdc++.h>
using namespace std;

// Give 5 extra marks to every mark below 40. marks is a reference (&) to
// main's vector, so change its boxes directly. Return how many marks changed.
int addBonus(vector<int>& marks) {
    // TODO: your code here
    return 0;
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
