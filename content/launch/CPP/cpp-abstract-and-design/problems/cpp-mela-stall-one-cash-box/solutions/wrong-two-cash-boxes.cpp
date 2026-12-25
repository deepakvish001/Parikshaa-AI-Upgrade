#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class CashBox {
public:
    long long cash;
    CashBox(long long start = 0) : cash(start) {}
};

class FoodCounter : public CashBox {
public:
    FoodCounter(long long start = 0) : CashBox(start) {}
    long long plates = 0;
    void sell(long long price, long long qty) {
        cash += price * qty;
        plates += qty;
    }
};

class GameCounter : public CashBox {
public:
    GameCounter(long long start = 0) : CashBox(start) {}
    long long games = 0;
    bool play(long long fee, long long prize) {
        cash += fee;
        games++;
        if (cash >= prize) {
            cash -= prize;
            return true;
        }
        return false;
    }
};

class ComboStall : public FoodCounter, public GameCounter {
public:
    ComboStall(long long start) : FoodCounter(start), GameCounter(start) {}
};

int main() {
    int m, q;
    cin >> m >> q;
    vector<unique_ptr<ComboStall>> stalls;
    for (int i = 0; i < m; i++) {
        long long start;
        cin >> start;
        stalls.push_back(make_unique<ComboStall>(start));
    }
    while (q--) {
        string op;
        int i;
        cin >> op >> i;
        FoodCounter& food = *stalls[i - 1];
        GameCounter& game = *stalls[i - 1];
        if (op == "s") {
            long long price, qty;
            cin >> price >> qty;
            food.sell(price, qty);
        } else if (op == "g") {
            long long fee, prize;
            cin >> fee >> prize;
            cout << (game.play(fee, prize) ? "won" : "no") << '\n';
        } else {
            cout << food.cash << ' ' << game.cash << ' ' << food.plates << ' ' << game.games << '\n';
        }
    }
    long long total = 0;
    for (auto& s : stalls) {
        FoodCounter& food = *s;
        total += food.cash;
    }
    cout << total << '\n';
    return 0;
}
