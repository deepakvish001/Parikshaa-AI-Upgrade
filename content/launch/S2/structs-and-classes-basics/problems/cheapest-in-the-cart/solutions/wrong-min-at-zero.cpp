#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    int price;
};

int main() {
    int n;
    cin >> n;
    vector<Item> cart(n);
    for (int i = 0; i < n; i++) cin >> cart[i].name >> cart[i].price;
    // Wrong: the lowest price starts at 0. No price is below 0, so low and at never change,
    // and it prints the first item's name with price 0.
    int low = 0, at = 0;
    for (int i = 0; i < n; i++)
        if (cart[i].price < low) {
            low = cart[i].price;
            at = i;
        }
    cout << cart[at].name << ' ' << low << '\n';
    return 0;
}
