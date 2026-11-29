#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string item;
    int price;
    char kind;
    cin >> item >> price >> kind;                                    // viz: read
    string card = item + " | Rs " + to_string(price) + " | " + kind;  // viz: card
    cout << card << "\n";                                            // viz: print
    return 0;
}
