#include <array>
#include <iostream>
#include <vector>
using namespace std;

array<long long, 3> jumpReport(vector<int>::const_iterator first, vector<int>::const_iterator last, int k) {
    auto it = first;
    long long sum = *it;
    while (last - it > k) {
        it += k;
        sum += *it;
    }
    long long left = last - it - 1;
    long long back = (k < last - first) ? *(last - k - 1) : -1;
    return {sum, left, back};
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> runs(n);
    for (int& x : runs) cin >> x;
    while (q--) {
        int l, r, k;
        cin >> l >> r >> k;
        array<long long, 3> a = jumpReport(runs.begin() + (l - 1), runs.begin() + r, k);
        cout << a[0] << ' ' << a[1] << ' ' << a[2] << '\n';
    }
    return 0;
}
