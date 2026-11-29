#include <bits/stdc++.h>
using namespace std;

// Wrong: reads each "line" with cin >> word. cin >> stops at the first space and jumps over
// newlines and empty lines, so every line looks like one number and the line boundaries are lost.
int main() {
    int t;
    cin >> t;
    vector<long long> sums;
    for (int k = 0; k < t; k++) {
        string word;
        cin >> word;
        long long total = 0;
        int count = 0;
        if (!word.empty()) {
            total = stoll(word);
            count = 1;
        }
        sums.push_back(total);
        cout << count << ' ' << total << '\n';
    }
    int best = 0;
    for (int k = 1; k < t; k++)
        if (sums[k] > sums[best]) best = k;
    cout << best + 1 << '\n';
    return 0;
}
