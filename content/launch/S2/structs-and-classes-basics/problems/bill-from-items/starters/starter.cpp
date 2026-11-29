#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    long long price;
    int qty;
};

// Return the sum of price * qty over every line of the bill (it can pass 2^31 - 1).
long long billTotal(const vector<Item>& bill) {
    // TODO: your code here
    return 0;
}

// Return the index of the line with the biggest price * qty.
// On a tie, return the index of the first such line.
int biggestLineIndex(const vector<Item>& bill) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Item> bill(n);
    for (int i = 0; i < n; i++) cin >> bill[i].name >> bill[i].price >> bill[i].qty;
    long long total = billTotal(bill);
    int b = biggestLineIndex(bill);
    cout << total << '\n' << bill[b].name << '\n';
    return 0;
}
