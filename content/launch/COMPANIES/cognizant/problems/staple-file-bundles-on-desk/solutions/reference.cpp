#include <bits/stdc++.h>
using namespace std;

// Return the bundle sizes from bottom to top after all files have arrived.
vector<long long> finalPile(long long c, const vector<int>& p) {
    vector<long long> pile;
    for (int pages : p) {
        long long top = pages;
        while (!pile.empty() && pile.back() <= top && pile.back() + top <= c) {
            top += pile.back();  // viz: staple
            pile.pop_back();
        }
        pile.push_back(top);  // viz: put
    }
    return pile;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c;
    cin >> n >> c;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    vector<long long> pile = finalPile(c, p);
    cout << pile.size() << '\n';
    for (size_t i = 0; i < pile.size(); i++) cout << (i ? " " : "") << pile[i];
    cout << '\n';
    return 0;
}
