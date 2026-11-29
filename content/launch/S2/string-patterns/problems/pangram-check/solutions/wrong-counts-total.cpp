#include <bits/stdc++.h>
using namespace std;

// Wrong: counts every letter, repeats too, and says YES when there are at least 26 letters.
// A long line that repeats a few letters looks complete, and the missing count is 26 - total.
int countMissing(const string& line) {
    int total = 0;
    for (char ch : line) {
        if (isalpha((unsigned char)ch)) total++;
    }
    if (total >= 26) return 0;
    return 26 - total;
}

int main() {
    string line;
    getline(cin, line);
    int missing = countMissing(line);
    if (missing == 0) cout << "YES\n";
    else cout << missing << '\n';
    return 0;
}
