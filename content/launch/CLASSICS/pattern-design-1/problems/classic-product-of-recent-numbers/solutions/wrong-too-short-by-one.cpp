#include <bits/stdc++.h>
using namespace std;

vector<long long> prod_{1};

// Note one throw with x points.
void add(int x) {
    if (x == 0) {
        prod_.resize(1);  // viz: zero
    } else {
        prod_.push_back(prod_.back() * x);  // viz: add
    }
}

// Return the product of the last k points.
long long lastProduct(int k) {
    long long answer = 0;
    if (k + 1 < (int)prod_.size()) answer = prod_.back() / prod_[prod_.size() - 1 - k];
    return answer;  // viz: ask
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        char op;
        int v;
        cin >> op >> v;
        if (op == '+') add(v);
        else cout << lastProduct(v) << '\n';
    }
    return 0;
}
