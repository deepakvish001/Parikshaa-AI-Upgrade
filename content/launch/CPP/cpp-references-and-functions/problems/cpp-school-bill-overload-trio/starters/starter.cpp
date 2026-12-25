#include <cmath>
#include <iostream>
using namespace std;

// Write the four functions named bill here.
int bill(int books) { return 0; }
int bill(int count, int price) { return 0; }
int bill(double metres) { return 0; }

int main() {
    int q;
    cin >> q;
    long long total = 0;
    while (q--) {
        char kind;
        cin >> kind;
        int amount;
        if (kind == 'N') {
            int books;
            cin >> books;
            amount = bill(books);
        } else if (kind == 'P') {
            int count, price;
            cin >> count >> price;
            amount = bill(count, price);
        } else if (kind == 'M') {
            double metres;
            cin >> metres;
            amount = bill(metres);
        } else {
            char pack;
            cin >> pack;
            amount = bill(pack);
        }
        total += amount;
        cout << amount << '\n';
    }
    cout << total << '\n';
    return 0;
}
