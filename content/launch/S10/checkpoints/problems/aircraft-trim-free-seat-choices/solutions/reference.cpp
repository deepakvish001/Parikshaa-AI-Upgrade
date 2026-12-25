#include <bits/stdc++.h>
using namespace std;

int smallestTilt(const string& s) {
    int lo = 1, hi = s.size();
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        int low = 0, high = 0;
        bool ok = true;
        for (char c : s) {
            low += c == 'L' ? 1 : -1;
            high += c == 'R' ? -1 : 1;
            if (low < -mid) low += 2;
            if (high > mid) high -= 2;
            if (low > high) {  // viz: step
                ok = false;
                break;
            }
        }
        if (ok) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    string s;
    cin >> s;
    cout << smallestTilt(s) << '\n';
    return 0;
}
