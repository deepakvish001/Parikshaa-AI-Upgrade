#include <bits/stdc++.h>
using namespace std;

// Slow: checks every pair of guests. Correct, but n * (n - 1) / 2 is about 3.2 * 10^9
// pairs for 8 * 10^4 guests.
int main() {
    int n;
    scanf("%d", &n);
    vector<int> a(n), b(n);
    for (int k = 0; k < n; k++) scanf("%d %d", &a[k], &b[k]);
    vector<long long> met(n, 0);
    long long pairs = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] < b[j] && a[j] < b[i]) {
                met[i]++;
                met[j]++;
                pairs++;
            }
    int who = max_element(met.begin(), met.end()) - met.begin();
    printf("%lld\n%d %lld\n", pairs, who + 1, met[who]);
    return 0;
}
