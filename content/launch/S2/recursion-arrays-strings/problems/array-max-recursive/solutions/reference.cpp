#include <bits/stdc++.h>
using namespace std;

// Index of the largest value in a[i ..]; on a tie, the first such index.
// The array goes by reference: no copy per call.
int bestIndexFrom(const vector<long long>& a, int i) {
    // Base case: only a[i] is left, so i is the answer.
    if (i == (int)a.size() - 1) {
        return i;  // viz: base
    }
    // Leap of faith: j is the first index of the largest value in a[i + 1 ..].
    int j = bestIndexFrom(a, i + 1);
    // >= keeps the earlier index i when a[i] ties with a[j].
    int best;
    if (a[i] >= a[j]) best = i;
    else best = j;
    return best;  // viz: back
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int idx = bestIndexFrom(a, 0);
    string out = to_string(a[idx]) + " " + to_string(idx);  // viz: print
    out += '\n';
    cout << out;
    return 0;
}
