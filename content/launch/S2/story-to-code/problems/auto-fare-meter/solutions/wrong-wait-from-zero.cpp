#include <bits/stdc++.h>
using namespace std;

// Wrong: charges every waiting minute, forgetting that the first 5 minutes are free.
long long fareOf(long long d, long long w) {
    long long km = 0;
    if (d > 1500) km = (d - 1500 + 999) / 1000;
    return 30 + 15 * km + w;
}

int main() {
    int t;
    cin >> t;
    for (int i = 0; i < t; i++) {
        long long d, w;
        cin >> d >> w;
        if (i > 0) cout << ' ';
        cout << fareOf(d, w);
    }
    cout << '\n';
    return 0;
}
