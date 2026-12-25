#include <iostream>
#include <vector>
using namespace std;

// Write the class Card here.
class Card {
public:
    Card(int start) {}
    bool give(Card& other, int amount) { return false; }
    int balance() const { return 0; }
};

int main() {
    int n, q;
    cin >> n >> q;
    vector<Card> cards;
    for (int i = 0; i < n; i++) {
        int start;
        cin >> start;
        cards.push_back(Card(start));
    }
    while (q--) {
        int from, to, amount;
        cin >> from >> to >> amount;
        bool ok = cards[from - 1].give(cards[to - 1], amount);
        cout << (ok ? "OK " : "NO ") << cards[from - 1].balance() << ' ' << cards[to - 1].balance() << '\n';
    }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << cards[i].balance();
    cout << '\n';
    return 0;
}
