#include <bits/stdc++.h>
using namespace std;

// marks > total / n is the same as marks * n > total, with no fraction. The sum needs 64 bits.
vector<string> aboveAverage(const vector<string>& names, const vector<long long>& marks, int n) {
    long long total = 0;
    vector<string> above;
    for (int i = 0; i < n; i++) {
        total += marks[i];  // viz: add
    }
    for (int i = 0; i < n; i++) {
        if (marks[i] * n > total) {  // viz: check
            above.push_back(names[i]);
        }
    }
    return above;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    vector<long long> marks(n);
    for (int i = 0; i < n; i++) cin >> names[i] >> marks[i];
    vector<string> above = aboveAverage(names, marks, n);
    if (above.empty()) {
        cout << "NONE\n";
        return 0;
    }
    string out;
    for (size_t k = 0; k < above.size(); k++) {
        if (k > 0) out += ' ';
        out += above[k];
    }
    out += '\n';
    cout << out;
    return 0;
}
