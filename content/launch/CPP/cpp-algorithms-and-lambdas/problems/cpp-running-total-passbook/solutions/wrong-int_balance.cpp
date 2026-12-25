#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

vector<long long> balancesAfter(long long opening, const vector<int>& entries) {
    vector<long long> out;
    int running = static_cast<int>(opening);
    for (int x : entries) {
        running = static_cast<int>(static_cast<long long>(running) + x);
        out.push_back(running);
    }
    return out;
}

vector<long long> entriesFrom(long long opening, const vector<long long>& balances) {
    vector<long long> out(balances.size());
    adjacent_difference(balances.begin(), balances.end(), out.begin());
    if (!out.empty()) out[0] -= opening;
    return out;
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
