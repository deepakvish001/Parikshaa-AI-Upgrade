#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

// Write the class Reel here: shoot, scrap, rate and middle.
class Reel {
public:
    void shoot(int rating) {}
    void scrap(int take) {}
    void rate(int take, int rating) {}
    int middle() { return 0; }
};

int main() {
    int q;
    cin >> q;
    Reel reel;
    while (q--) {
        char op;
        cin >> op;
        if (op == 'S') {
            int rating;
            cin >> rating;
            reel.shoot(rating);
        } else {
            int take, rating;
            cin >> take;
            if (op == 'X') {
                reel.scrap(take);
            } else {
                cin >> rating;
                reel.rate(take, rating);
            }
        }
        cout << reel.middle() << '\n';
    }
    return 0;
}
