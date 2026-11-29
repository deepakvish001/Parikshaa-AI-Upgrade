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
    int best = 0;
    for (int i = 1; i < n; i++)
        if (shop[i].price < shop[best].price) best = i;
    cout << shop[best].name << '\n';
    return 0;
}
