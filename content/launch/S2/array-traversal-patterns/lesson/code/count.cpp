#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int even = 0, inRange = 0, negative = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 == 0) even++;
        if (a[i] >= 10 && a[i] <= 20) inRange++;
        if (a[i] < 0) negative++;
    }
    cout << "even " << even << ", in 10..20 " << inRange << ", negative " << negative << '\n';
    return 0;
}
