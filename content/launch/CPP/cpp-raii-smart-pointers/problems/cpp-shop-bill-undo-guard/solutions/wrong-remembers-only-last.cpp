#include <iostream>
#include <stdexcept>
#include <utility>
#include <vector>
using namespace std;

class Bill {
    vector<int>& stock;
    vector<pair<int, int>> taken;

public:
    Bill(vector<int>& stock) : stock(stock) {}
    Bill(const Bill&) = delete;
    Bill& operator=(const Bill&) = delete;
    void take(int item, int qty) {
        if (stock[item] < qty) throw runtime_error("short");
        stock[item] -= qty;
        taken.assign(1, {item, qty});
    }
    void pay() { taken.clear(); }
    ~Bill() {
        for (const auto& line : taken) stock[line.first] += line.second;
    }
};

int main() {
    int n, b;
    cin >> n >> b;
    vector<int> stock(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> stock[i];
    while (b--) {
        int end, k;
        cin >> end >> k;
        vector<int> who(k), item(k), qty(k);
        for (int i = 0; i < k; i++) cin >> who[i] >> item[i] >> qty[i];
        const char* word = "ok";
        try {
            Bill first(stock);
            Bill second(stock);
            for (int i = 0; i < k; i++) (who[i] == 1 ? first : second).take(item[i], qty[i]);
            if (end == 3) throw runtime_error("cancelled");
            first.pay();
            if (end == 1) second.pay();
        } catch (const runtime_error&) {
            word = "failed";
        }
        int total = 0;
        for (int x : stock) total += x;
        cout << word << ' ' << total << '\n';
    }
    for (int i = 1; i <= n; i++) cout << stock[i] << (i < n ? ' ' : '\n');
    return 0;
}
