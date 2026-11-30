#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    long long price;
    int qty;
};

// Add price * qty of every line. price is long long, so the product is 64-bit too.
long long billTotal(const vector<Item>& bill) {
    long long total = 0;
    for (int i = 0; i < (int)bill.size(); i++) {
        long long line = bill[i].price * bill[i].qty;
        total += line;  // viz: add
    }
    return total;
}

// Keep the index of the line with the biggest price * qty. Strict > keeps the first one on a tie.
int biggestLineIndex(const vector<Item>& bill) {
    int best = 0;
    for (int i = 1; i < (int)bill.size(); i++) {
        long long cost = bill[i].price * bill[i].qty;
        long long bestCost = bill[best].price * bill[best].qty;
        if (cost > bestCost) {  // viz: check
            best = i;  // viz: move
        }
    }
    return best;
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
