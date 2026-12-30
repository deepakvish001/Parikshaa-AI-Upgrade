#include <bits/stdc++.h>
using namespace std;

class Stock {
public:
    Stock(int total, int k, int keep, int pace) {
        // TODO: the buckets, the holds, and who has paid
    }

    string hold(int now, int buyer) {
        return "held";
    }

    string pay(int now, int buyer) {
        return "no hold";
    }

    string cancel(int now, int buyer) {
        return "no hold";
    }

    vector<int> free(int now) {
        return {};
    }
};

// ---- The program around your class. ----
int main() {
    int q, total, k, keep, pace;
    cin >> q >> total >> k >> keep >> pace;
    Stock stock(total, k, keep, pace);
    for (int i = 1; i < q; i++) {
        string kind;
        int now, buyer;
        cin >> kind >> now;
        if (kind == "free") {
            cout << "free";
            for (int lamps : stock.free(now)) cout << " " << lamps;
            cout << "\n";
            continue;
        }
        cin >> buyer;
        string answer = kind == "hold" ? stock.hold(now, buyer) : kind == "pay" ? stock.pay(now, buyer) : stock.cancel(now, buyer);
        cout << buyer << " " << answer << "\n";
    }
}
