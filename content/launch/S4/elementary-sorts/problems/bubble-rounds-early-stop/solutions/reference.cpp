#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    // Each pass moves a child with a taller child in front exactly 1 place forward. The passes with a swap are
    // max over i of t = (children before i who are strictly taller); 1 more pass finds no swap.
    int best = 0;
    for (int i = 0; i < n; i++) {
        int t = 0;
        for (int j = 0; j < i; j++)
            if (h[j] > h[i]) t++;
        if (t > best) {  // viz: kid
            best = t;  // viz: best
        }
    }
    int passes = n > 1 ? best + 1 : 0;  // viz: answer
    cout << passes << '\n';
    return 0;
}
