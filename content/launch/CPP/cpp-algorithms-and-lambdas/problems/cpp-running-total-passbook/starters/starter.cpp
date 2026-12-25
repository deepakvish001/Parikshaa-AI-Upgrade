#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

// Write the two functions.
vector<long long> balancesAfter(long long opening, const vector<int>& entries) {
    return {};
}
vector<long long> entriesFrom(long long opening, const vector<long long>& balances) {
    return {};
}

void printLine(const vector<long long>& v) {
    for (size_t i = 0; i < v.size(); i++) cout << (i ? " " : "") << v[i];
    cout << '\n';
}

int main() {
    long long opening;
    int n, m;
    cin >> opening >> n;
    vector<int> entries(n);
    for (int& x : entries) cin >> x;
    cin >> m;
    vector<long long> balances(m);
    for (long long& x : balances) cin >> x;
    printLine(balancesAfter(opening, entries));
    printLine(entriesFrom(opening, balances));
}
