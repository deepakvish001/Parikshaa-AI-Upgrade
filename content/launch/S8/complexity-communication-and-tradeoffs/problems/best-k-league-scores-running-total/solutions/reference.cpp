#include <bits/stdc++.h>
using namespace std;

vector<long long> bestTotals(const vector<int>& scores, int k) {
    priority_queue<int, vector<int>, greater<int>> heap;
    long long total = 0;
    vector<long long> out;
    for (int score : scores) {
        if ((int)heap.size() < k) {
            heap.push(score);
            total += score;
        } else if (score > heap.top()) {
            total += score - heap.top();
            heap.pop();
            heap.push(score);
        }
        out.push_back(total);  // viz: rate
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> scores(n);
    for (int& s : scores) cin >> s;
    for (long long t : bestTotals(scores, k)) cout << t << ' ';
    cout << '\n';
    return 0;
}
