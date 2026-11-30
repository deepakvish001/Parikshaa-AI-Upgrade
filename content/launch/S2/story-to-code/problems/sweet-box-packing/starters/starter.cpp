#include <bits/stdc++.h>
using namespace std;

struct Packing {
    long long dozen;
    long long half;
    long long single;
    long long boxes;
};

// For every order: the boxes of 12, the boxes of 6, the single boxes, and all the boxes together.
vector<Packing> packOrders(const vector<long long>& orders) {
    int t = orders.size();
    vector<Packing> result(t);
    // TODO: your code here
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
