#include <bits/stdc++.h>
using namespace std;

// After sync_with_stdio(false) use ONLY cin for input and ONLY cout for output.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // The total reaches 10^11: long long, not int.
    long long total = 0, best = 0;
    for (int i = 0; i < n; i++) {
        long long p;
        cin >> p;
        total += p;
        best = max(best, p);                                                   // viz: point
    }
    // cin >> stops right after the last number; the rest of line 2 (its '\n') is still unread.
    // Skip it, then getline reads the whole 3rd line, spaces and all.
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
    string name;
    getline(cin, name);                                                        // viz: name
    if (!name.empty() && name.back() == '\r') name.pop_back();
    string out = name + "\n" + to_string(total) + " " + to_string(best) + "\n"; // viz: answer
    cout << out;
    return 0;
}
