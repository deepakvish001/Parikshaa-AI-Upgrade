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
    // TODO: your code here
    return 0;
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
