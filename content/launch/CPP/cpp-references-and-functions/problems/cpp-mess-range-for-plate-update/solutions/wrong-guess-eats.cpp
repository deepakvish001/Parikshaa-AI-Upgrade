#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int playRound(vector<int>& plates, int kind, int x) {
    int sum = 0;
    if (kind == 3) {
        for (int& p : plates) {
            p = max(p - x, 0);
            sum += p;
        }
        return sum;
    }
    for (int& p : plates) {
        if (kind == 1) p += x;
        else p = min(p, x);
        sum += p;
    }
    return sum;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> plates(n);
    for (int& p : plates) cin >> p;
    while (q--) {
        int kind, x;
        cin >> kind >> x;
        cout << playRound(plates, kind, x) << '\n';
    }
    for (int k = 0; k < n; k++) cout << plates[k] << (k + 1 == n ? '\n' : ' ');
    return 0;
}
