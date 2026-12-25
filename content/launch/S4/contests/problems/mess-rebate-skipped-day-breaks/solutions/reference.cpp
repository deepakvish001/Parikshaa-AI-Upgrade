#include <bits/stdc++.h>
using namespace std;

int rebateDays(int k, const string& reg) {
    int total = 0, skipped = 0;
    for (char day : reg + "E") {
        if (day == 'S') {  // viz: day
            skipped++;
        } else if (day == 'E') {
            if (skipped >= k) total += skipped;
            skipped = 0;
        }
    }
    return total;
}

int main() {
    int n, k;
    string reg;
    cin >> n >> k >> reg;
    cout << rebateDays(k, reg) << '\n';
    return 0;
}
