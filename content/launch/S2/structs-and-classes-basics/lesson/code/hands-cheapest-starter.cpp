#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    long long price;
};

int main() {
    int n;
    cin >> n;
    vector<Item> shop(n);
    for (int i = 0; i < n; i++) cin >> shop[i].name >> shop[i].price;
    // TODO: find the index of the cheapest item (on a tie, the first one).
    int best = n - 1;
    cout << shop[best].name << '\n';
    return 0;
}
