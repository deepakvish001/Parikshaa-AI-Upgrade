#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> runs(n);
    for (int i = 0; i < n; i++) cin >> runs[i];
    // A match is a "record" if it beats every match before it. The first match is always a record.
    int records = 0;
    int bestSoFar = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || runs[i] > bestSoFar) {
            records++;
            bestSoFar = runs[i];
        }
    }
    cout << "records " << records << ", best " << bestSoFar << '\n';
    return 0;
}
