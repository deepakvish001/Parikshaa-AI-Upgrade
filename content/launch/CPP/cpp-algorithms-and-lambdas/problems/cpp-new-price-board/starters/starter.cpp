#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

vector<int> newPrices(const vector<int>& old, const vector<int>& change) {
    // TODO: your code here
    return {};
}

vector<int> withTax(const vector<int>& prices, int p) {
    // TODO: your code here
    return {};
}

void show(const vector<int>& v) {
    for (size_t i = 0; i < v.size(); i++) cout << (i ? " " : "") << v[i];
    cout << '\n';
}

int main() {
    int n, p;
    cin >> n >> p;
    vector<int> old(n), change(n);
    for (int& x : old) cin >> x;
    for (int& x : change) cin >> x;
    vector<int> fresh = newPrices(old, change);
    show(fresh);
    show(withTax(fresh, p));
    return 0;
}
