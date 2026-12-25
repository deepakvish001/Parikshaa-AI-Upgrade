#include <bits/stdc++.h>
using namespace std;

// Return the fewest marks to insert.
int fewestMarks(const string& log) {
    int open = 0, added = 0;
    size_t i = 0;
    while (i < log.size()) {
        if (log[i] == '(') {
            open++;  // viz: out
            i++;
            continue;
        }
        if (i + 1 < log.size() && log[i + 1] == ')') {
            i += 2;
        } else {
            added++;
            i++;
        }
        if (open > 0) open--;  // viz: back
        else added++;
    }
    return added + 2 * open;
}

int main() {
    string log;
    cin >> log;
    cout << fewestMarks(log) << '\n';
    return 0;
}
