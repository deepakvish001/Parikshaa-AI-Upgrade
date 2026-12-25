#include <bits/stdc++.h>
using namespace std;

// price is a string of digits. Return the largest string after at most one swap.
string bestPrice(string price) {
    int best = (int)price.size() - 1, left = -1, right = -1;
    for (int i = (int)price.size() - 1; i >= 0; i--) {
        if (price[i] > price[best]) {  // viz: look
            best = i;
        } else if (price[i] < price[best]) {
            left = i;
            right = best;
        }
    }
    if (left >= 0) swap(price[left], price[right]);
    return price;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string price;
    cin >> price;
    cout << bestPrice(price) << '\n';
    return 0;
}
