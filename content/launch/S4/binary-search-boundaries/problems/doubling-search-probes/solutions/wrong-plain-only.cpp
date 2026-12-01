#include <bits/stdc++.h>
using namespace std;

// Mistake: skips the doubling and runs the plain search on the whole register, lines 1 to n. The position is right,
// but the count of looks is the plain search's count, not the count of the stated procedure.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 1, hi = n, pos = -1, looks = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            looks++;
            if (a[mid - 1] == x) { pos = mid; break; }
            if (a[mid - 1] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        out += to_string(pos) + " " + to_string(looks) + "\n";
    }
    cout << out;
    return 0;
}
