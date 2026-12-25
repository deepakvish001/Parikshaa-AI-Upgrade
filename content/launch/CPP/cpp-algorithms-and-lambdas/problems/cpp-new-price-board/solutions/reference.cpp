#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

vector<int> newPrices(const vector<int>& old, const vector<int>& change) {
    vector<int> result(old.size());
    transform(old.begin(), old.end(), change.begin(), result.begin(), [](int a, int b) { return std::max(1, a + b); });
    return result;
}

vector<int> withTax(const vector<int>& prices, int p) {
    vector<int> result(prices.size());
    transform(prices.begin(), prices.end(), result.begin(), [p](int v) { return (v * (100 + p) + 99) / 100; });
    return result;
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
