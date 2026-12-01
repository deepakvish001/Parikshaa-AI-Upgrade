#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);   // jar types, each 1, 2 or 3
    for (int i = 0; i < n; i++) cin >> a[i];
    int end1 = 0, end2 = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] == 1) end1++;
        if (a[i] == 2) end2++;
    }
    end2 += end1;   // zone of type 1: 0 .. end1 - 1, type 2: end1 .. end2 - 1, type 3: the rest
    // c[x][y]: how many jars of type x + 1 stand in the zone of type y + 1 (0-based table)
    int c[3][3] = {};
    for (int i = 0; i < n; i++) {
        int zone = i < end1 ? 0 : (i < end2 ? 1 : 2);
        c[a[i] - 1][zone]++;   // viz: count
    }
    int swaps = 0;
    int left = 0;   // misplaced jars that are still left after all the 2-cycles
    for (int x = 0; x < 3; x++) {
        for (int y = x + 1; y < 3; y++) {
            int two = min(c[x][y], c[y][x]);   // jar pairs that 1 swap sends home together
            swaps += two;
            left += c[x][y] + c[y][x] - 2 * two;   // viz: pair
        }
    }
    // The jars left over form 3-cycles: 3 jars, 2 swaps each.
    swaps += 2 * (left / 3);   // viz: rest
    cout << swaps << "\n";
    return 0;
}
