// Wrong: passes k % block down. At a block border that is 0, which is not a position
// counting from 1, and the rest comes out as the first word instead of the last.
#include <bits/stdc++.h>
using namespace std;
long long fact_[21];
string kth(string pool, long long k) {
    if (pool.empty()) return "";
    long long block = fact_[pool.size() - 1];
    long long idx = max(0LL, (k - 1) / block);
    char c = pool[idx];
    pool.erase(idx, 1);
    return c + kth(pool, k % block);
}
int main() {
    fact_[0] = 1;
    for (int i = 1; i <= 20; i++) fact_[i] = fact_[i - 1] * i;
    int t;
    cin >> t;
    while (t--) {
        string s;
        long long k;
        cin >> s >> k;
        sort(s.begin(), s.end());
        cout << kth(s, k) << "\n";
    }
}
