#include <bits/stdc++.h>
using namespace std;

// T is tea, C is coffee, S is a samosa. Count the stretches with teas - coffees >= k.
long long teaStretches(const string& sales, int k) {
    int n = sales.size();
    int shift = 2 * n + 1;
    vector<int> seen(3 * n + 3, 0);
    seen[shift] = 1;
    long long low = k == 0 ? 1 : 0, total = 0;
    int lead = 0;
    for (char order : sales) {
        if (order == 'T') {
            lead++;
            low += seen[lead - k + shift];
        } else if (order == 'C') {
            low -= seen[lead - k + shift];
            lead--;
        }
        total += low;  // viz: order
        seen[lead + shift]++;
        if (k == 0) low++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string sales;
    cin >> n >> k >> sales;
    cout << teaStretches(sales, k) << '\n';
    return 0;
}
