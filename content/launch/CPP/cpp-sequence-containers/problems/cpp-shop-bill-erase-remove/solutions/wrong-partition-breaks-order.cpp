#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int cancelPrice(vector<int>& bill, int p) {
    auto keep = remove(bill.begin(), bill.end(), p);
    int gone = bill.end() - keep;
    bill.erase(keep, bill.end());
    return gone;
}

int dropCheaper(vector<int>& bill, int m) {
    auto keep = partition(bill.begin(), bill.end(), [m](int x) { return x >= m; });
    int gone = bill.end() - keep;
    bill.erase(keep, bill.end());
    return gone;
}

int main() {
    int q;
    cin >> q;
    vector<int> bill;
    while (q--) {
        int kind, x;
        cin >> kind >> x;
        if (kind == 1) {
            bill.push_back(x);
            continue;
        }
        int gone = kind == 2 ? cancelPrice(bill, x) : dropCheaper(bill, x);
        long long total = 0;
        for (int v : bill) total += v;
        cout << gone << ' ' << bill.size() << ' ' << total << ' ' << (bill.empty() ? -1 : bill.back()) << '\n';
    }
    cout << "bill";
    for (int v : bill) cout << ' ' << v;
    cout << '\n';
    return 0;
}
