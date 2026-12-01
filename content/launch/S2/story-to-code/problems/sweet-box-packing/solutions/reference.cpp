#include <bits/stdc++.h>
using namespace std;

struct Packing {
    long long dozen;
    long long half;
    long long single;
    long long boxes;
};

// Big boxes first: as many boxes of 12 as fit, then one box of 6 if 6 are left,
// then the last 0 to 5 sweets go into single boxes. n can be 10^18: long long.
vector<Packing> packOrders(const vector<long long>& orders) {
    int t = orders.size();
    vector<Packing> result(t);
    for (int i = 0; i < t; i++) {
        long long n = orders[i];
        long long dozen = n / 12;  // viz: dozen
        long long rest = n % 12;
        long long half = rest / 6;
        long long single = rest % 6;  // viz: rest
        result[i] = {dozen, half, single, dozen + half + single};
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<long long> orders(t);
    for (int i = 0; i < t; i++) cin >> orders[i];
    vector<Packing> result = packOrders(orders);
    string out;
    for (const Packing& p : result) {
        out += to_string(p.dozen) + ' ' + to_string(p.half) + ' ' + to_string(p.single) + ' ' +
               to_string(p.boxes) + '\n';
    }
    cout << out;
    return 0;
}
