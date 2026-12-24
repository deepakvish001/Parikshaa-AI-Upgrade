#include <bits/stdc++.h>
using namespace std;

// price[k - 1] is the price of a piece of k feet
long long bestProfit(int L, int m, int c, const vector<int>& price) {
    vector<long long> best(L + 1, 0);
    for (int size = 1; size <= L; size++) {
        long long top = size <= m ? price[size - 1] : LLONG_MIN;
        for (int k = 1; k <= m && k < size; k++) {
            long long value = price[k - 1] - c + best[size - k];
            if (value > top) top = value;
        }
        best[size] = top;  // viz: size
    }
    return best[L];
}

int main() {
    int L, m, c;
    cin >> L >> m >> c;
    vector<int> price(m);
    for (int& p : price) cin >> p;
    cout << bestProfit(L, m, c, price) << '\n';
    return 0;
}
