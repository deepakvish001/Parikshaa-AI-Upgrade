#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

struct Entry {
    int plates;
    int price;
};

long long billTotal(const vector<Entry>& entries) {
    return accumulate(entries.begin(), entries.end(), 0LL, [](long long sum, const Entry& e) {
        return sum + static_cast<long long>(e.plates) * e.price;
    });
}

int main() {
    int n;
    cin >> n;
    vector<Entry> entries(n);
    for (auto& e : entries) cin >> e.plates >> e.price;
    cout << billTotal(entries) << '\n';
    return 0;
}
