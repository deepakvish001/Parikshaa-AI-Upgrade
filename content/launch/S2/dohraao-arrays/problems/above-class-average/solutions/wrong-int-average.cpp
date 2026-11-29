#include <bits/stdc++.h>
using namespace std;

// Wrong: computes the average with integer division. In C++ -4 / 3 is -1 (it rounds toward 0), so a
// student with -1, who is above the true average -1.33, is left out.
int main() {
    int n;
    cin >> n;
    vector<string> names(n);
    vector<long long> marks(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> names[i] >> marks[i];
        total += marks[i];
    }
    long long avg = total / n;
    string out;
    for (int i = 0; i < n; i++) {
        if (marks[i] > avg) {
            if (!out.empty()) out += ' ';
            out += names[i];
        }
    }
    if (out.empty()) out = "NONE";
    cout << out << '\n';
    return 0;
}
