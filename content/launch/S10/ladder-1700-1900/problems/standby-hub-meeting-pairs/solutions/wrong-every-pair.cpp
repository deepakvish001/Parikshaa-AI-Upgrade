#include <bits/stdc++.h>
using namespace std;

long long meetingPairs(const vector<int>& a, const vector<int>& b) {
    long long total = 0;
    for (size_t i = 0; i < a.size(); i++)
        for (size_t j = i + 1; j < a.size(); j++) {
            int g = __gcd(a[i], a[j]);
            if (b[i] % g == b[j] % g) total++;
        }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << meetingPairs(a, b) << '\n';
    return 0;
}
