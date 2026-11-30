#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a = {10, 20, 30};
    int n = a.size();
    int hits = 0;
    for (int mask = 0; mask < (1 << n); mask++) {   // 0 .. 2^n - 1
        string bits = "", items = "[";
        int sum = 0;
        for (int j = n - 1; j >= 0; j--) bits += ((mask >> j) & 1) ? '1' : '0';
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) {                    // bit i is 1: item i is taken
                if (items.size() > 1) items += ", ";
                items += to_string(a[i]);
                sum += a[i];
            }
        }
        items += "]";
        cout << mask << " = " << bits << " -> " << items << "\n";
        if (sum == 30) hits++;
    }
    cout << "subsets with sum 30: " << hits << "\n";
    return 0;
}
