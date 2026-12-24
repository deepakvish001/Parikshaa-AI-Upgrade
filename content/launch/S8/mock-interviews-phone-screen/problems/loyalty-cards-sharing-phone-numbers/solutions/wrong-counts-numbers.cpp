#include <bits/stdc++.h>
using namespace std;

static int parentOf[200001];

static int root(int x) {
    while (parentOf[x] != x) {
        parentOf[x] = parentOf[parentOf[x]];
        x = parentOf[x];
    }
    return x;
}
// first[i] and second[i] are the phone ids of card i. Return {customers, most cards}.
pair<int, int> countCustomers(int n, const vector<int>& first, const vector<int>& second) {
    for (int x = 0; x <= 200000; x++) parentOf[x] = x;
    for (int i = 0; i < n; i++) {
        int a = root(first[i]), b = root(second[i]);
        if (a != b) parentOf[a] = b;  // viz: join
    }
    vector<int> cards(200001, 0);
    int customers = 0, most = 0;
    for (int i = 0; i < n; i++) {
        int r = root(first[i]);
        if (cards[r] == 0) customers++;
        cards[r]++;  // viz: tally
        most = std::max(most, cards[r] + (first[i] != second[i] ? 1 : 0));
    }
    return {customers, most};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> first(n), second(n);
    for (int i = 0; i < n; i++) cin >> first[i] >> second[i];
    auto [customers, most] = countCustomers(n, first, second);
    cout << customers << ' ' << most << '\n';
    return 0;
}
