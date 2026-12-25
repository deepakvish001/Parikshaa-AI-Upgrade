#include <iostream>
#include <vector>
using namespace std;

class Register {
    vector<int> c;

public:
    Register(int n) : c(n + 1, 0) {}
    int& coupons(int i) { return c[i]; }
};

int handle(Register& reg, int kind, int i, int x, int j) {
    if (reg.coupons(i) < x) return -1;
    if (kind == 1) {
        auto& mine = reg.coupons(i);
        mine -= x;
        return mine;
    }
    if (kind == 2) {
        auto trial = reg.coupons(i);
        trial -= x;
        return trial;
    }
    auto from = reg.coupons(i);
    auto to = reg.coupons(j);
    reg.coupons(i) = from - x;
    reg.coupons(j) = to + x;
    return reg.coupons(i);
}

int main() {
    int n, q;
    cin >> n >> q;
    Register reg(n);
    for (int i = 1; i <= n; i++) cin >> reg.coupons(i);
    while (q--) {
        int kind, i, x;
        cin >> kind >> i >> x;
        int j = i;
        if (kind == 3) cin >> j;
        cout << handle(reg, kind, i, x, j) << '\n';
    }
    for (int i = 1; i <= n; i++) cout << reg.coupons(i) << (i == n ? '\n' : ' ');
    return 0;
}
