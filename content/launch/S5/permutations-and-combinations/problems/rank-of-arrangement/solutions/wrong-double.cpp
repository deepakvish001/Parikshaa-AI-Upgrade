// Wrong: adds the rank up in a double, which keeps only about 16 digits, so ranks near 20!
// lose their last digits.
#include <bits/stdc++.h>
using namespace std;
double f[21];
double rank_(const string &w, size_t from) {
    if (from == w.size()) return 1;
    int smaller = 0;
    for (size_t i = from + 1; i < w.size(); i++)
        if (w[i] < w[from]) smaller++;
    return smaller * f[w.size() - from - 1] + rank_(w, from + 1);
}
int main() {
    f[0] = 1;
    for (int i = 1; i <= 20; i++) f[i] = f[i - 1] * i;
    int t;
    cin >> t;
    while (t--) {
        string w;
        cin >> w;
        cout << (unsigned long long)rank_(w, 0) << "\n";
    }
}
