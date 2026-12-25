#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int before, today, count_up = 0;
    cin >> before;
    for (int i = 1; i < n; i++) {
        cin >> today;
        if (today > before) count_up++;  // viz: cmp
        before = today;
    }
    cout << count_up << '\n';
    return 0;
}
