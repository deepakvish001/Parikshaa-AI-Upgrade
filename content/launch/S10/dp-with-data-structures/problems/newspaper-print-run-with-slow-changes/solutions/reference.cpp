#include <bits/stdc++.h>
using namespace std;

// a, s, e are 0-based. Return the smallest total loss.
long long smallestLoss(int n, int up, int down, const vector<int>& a, const vector<int>& s, const vector<int>& e) {
    priority_queue<pair<long long, long long>> left;
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<pair<long long, long long>>> right;
    long long shiftLeft = 0, shiftRight = 0, loss = 0;
    for (int i = 0; i < n; i++) {
        if (i) {
            shiftLeft -= down;
            shiftRight += up;
        }
        long long x = a[i], need = e[i];  // viz: day
        left.push({x - shiftLeft, need});
        while (need) {
            auto [key, weight] = left.top();
            long long point = key + shiftLeft, move = min(weight, need);
            loss += move * (point - x);
            left.pop();
            if (move < weight) left.push({key, weight - move});
            right.push({point - shiftRight, move});
            need -= move;
        }
        need = s[i];
        right.push({x - shiftRight, need});
        while (need) {
            auto [key, weight] = right.top();
            long long point = key + shiftRight, move = min(weight, need);
            loss += move * (x - point);
            right.pop();
            if (move < weight) right.push({key, weight - move});
            left.push({point - shiftLeft, move});
            need -= move;
        }
    }
    return loss;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, up, down;
    cin >> n >> up >> down;
    vector<int> a(n), s(n), e(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> s[i] >> e[i];
    cout << smallestLoss(n, up, down, a, s, e) << '\n';
    return 0;
}
