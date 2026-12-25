#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

struct Entry {
    int plates;
    int price;
};

long long billTotal(const vector<Entry>& entries) {
    // TODO: your code here
    return 0;
}

int main() {
    int n;
    cin >> n;
    vector<Entry> entries(n);
    for (auto& e : entries) cin >> e.plates >> e.price;
    cout << billTotal(entries) << '\n';
    return 0;
}
