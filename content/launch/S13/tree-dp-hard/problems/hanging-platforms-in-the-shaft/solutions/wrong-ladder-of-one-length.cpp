#include <bits/stdc++.h>
using namespace std;

struct Cost {
    priority_queue<long long> left;                                        // bends where f falls
    priority_queue<long long, vector<long long>, greater<long long>> right;  // bends where f rises
    long long moveLeft = 0, moveRight = 0, lowest = 0;

    void addFalling(long long a) {  // add max(0, a - x)
        right.push(a - moveRight);
        long long r = right.top() + moveRight;
        right.pop();
        left.push(r - moveLeft);
        lowest += a - r;
    }
    void addRising(long long a) {  // add max(0, x - a)
        left.push(a - moveLeft);
        long long l = left.top() + moveLeft;
        left.pop();
        right.push(l - moveRight);
        lowest += l - a;
    }
};

// Index 0 is not used; up, low and high start at index 2. Return the least cost.
long long leastShift(int n, const vector<long long>& depth, const vector<int>& up, const vector<long long>& low,
                     const vector<long long>& high) {
    vector<unique_ptr<Cost>> state(n + 1);
    for (int v = n; v >= 1; v--) {
        unique_ptr<Cost> mine = move(state[v]);
        if (!mine) mine = make_unique<Cost>();
        mine->addFalling(depth[v]);
        mine->addRising(depth[v]);
        long long lowest = mine->lowest;  // viz: done
        if (v == 1) return lowest;
        mine->moveLeft -= high[v];
        mine->moveRight -= high[v];
        unique_ptr<Cost>& other = state[up[v]];
        if (!other) {
            other = move(mine);
            continue;
        }
        if (other->left.size() < mine->left.size()) swap(other, mine);
        other->lowest += mine->lowest;
        while (!mine->left.empty()) {
            other->addFalling(mine->left.top() + mine->moveLeft);
            mine->left.pop();
        }
        while (!mine->right.empty()) {
            other->addRising(mine->right.top() + mine->moveRight);
            mine->right.pop();
        }
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> depth(n + 1), low(n + 1), high(n + 1);
    vector<int> up(n + 1);
    for (int i = 1; i <= n; i++) cin >> depth[i];
    for (int i = 2; i <= n; i++) cin >> up[i] >> low[i] >> high[i];
    cout << leastShift(n, depth, up, low, high) << '\n';
    return 0;
}
