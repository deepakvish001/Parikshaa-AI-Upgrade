#include <bits/stdc++.h>
using namespace std;

// Hire k people, each time the cheapest among the first c and the last c left. Return the total.
long long hireCost(const vector<int>& cost, int k, int c) {
    typedef pair<int, int> P;
    priority_queue<P, vector<P>, greater<P>> front, back;
    int left = 0, right = (int)cost.size() - 1;
    long long total = 0;
    for (int round = 0; round < k; round++) {
        while ((int)front.size() < c && left <= right) {
            front.push({cost[left], left});
            left++;
        }
        while ((int)back.size() < c && left <= right) {
            back.push({cost[right], right});
            right--;
        }
        if (!front.empty() && (back.empty() || front.top() <= back.top())) {
            int price = front.top().first;
            front.pop();
            total += price;  // viz: front
        } else {
            int price = back.top().first;
            back.pop();
            total += price;  // viz: back
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, c;
    cin >> n >> k >> c;
    vector<int> cost(n);
    for (int& x : cost) cin >> x;
    cout << hireCost(cost, k, c) << '\n';
    return 0;
}
