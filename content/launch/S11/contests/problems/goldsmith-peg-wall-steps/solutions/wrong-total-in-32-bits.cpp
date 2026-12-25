#include <bits/stdc++.h>
using namespace std;

// Return the smallest total cost.
long long cheapestFix(int n, int lo, int hi, int up, int down, const vector<int>& a) {
    priority_queue<pair<long long, int>> left;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> right;
    long long shiftLeft = 0, shiftRight = 0;
    int total = 0;
    for (int i = 0; i < n; i++) {
        long long target = a[i];
        if (i) {
            shiftLeft += lo;
            shiftRight += hi;
        }
        int need = down;
        while (need && !right.empty() && right.top().first + shiftRight < target) {
            auto [stored, weight] = right.top();
            right.pop();
            long long where = stored + shiftRight;
            int move = std::min(need, weight);
            total += move * (target - where);
            if (weight > move) right.push({stored, weight - move});
            left.push({where - shiftLeft, move});
            right.push({target - shiftRight, move});
            need -= move;
        }
        if (need) left.push({target - shiftLeft, need});
        need = up;
        while (need && !left.empty() && left.top().first + shiftLeft > target) {
            auto [stored, weight] = left.top();
            left.pop();
            long long where = stored + shiftLeft;
            int move = std::min(need, weight);
            total += move * (where - target);
            if (weight > move) left.push({stored, weight - move});
            right.push({where - shiftRight, move});
            left.push({target - shiftLeft, move});
            need -= move;
        }
        if (need) right.push({target - shiftRight, need});  // viz: peg
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi, up, down;
    cin >> n >> lo >> hi >> up >> down;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << cheapestFix(n, lo, hi, up, down, a) << '\n';
    return 0;
}
