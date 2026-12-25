#include <bits/stdc++.h>
using namespace std;

// height[0] is field 1. Return the field number, or 0.
int firstHighField(const vector<int>& height) {
    for (int field = 2; field <= (int)height.size(); field++) {
        int feeder = field / 2;
        if (height[field - 1] > height[feeder - 1])  // viz: check
            return field;
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> height(n);
    for (int& h : height) cin >> h;
    cout << firstHighField(height) << '\n';
    return 0;
}
