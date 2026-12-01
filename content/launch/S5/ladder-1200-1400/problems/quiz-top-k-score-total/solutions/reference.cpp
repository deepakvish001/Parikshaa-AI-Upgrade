#include <bits/stdc++.h>
using namespace std;

// top: min-heap of the k best scores on the board; rest: max-heap of the others.
// Removed scores stay inside a heap until they reach its top: goneTop / goneRest count them.
struct TopBoard {
    int k;
    priority_queue<int, vector<int>, greater<int>> top;
    priority_queue<int> rest;
    vector<int> goneTop, goneRest;
    int topN = 0, restN = 0;
    long long topSum = 0;

    TopBoard(int k) : k(k), goneTop(1000001, 0), goneRest(1000001, 0) {}

    void clean() {
        while (!top.empty() && goneTop[top.top()] > 0) {
            goneTop[top.top()]--;
            top.pop();
        }
        while (!rest.empty() && goneRest[rest.top()] > 0) {
            goneRest[rest.top()]--;
            rest.pop();
        }
    }

    void add(int x) {
        clean();
        if (topN < k) {
            top.push(x);
            topN++;
            topSum += x;
        } else if (x > top.top()) {
            // x joins the best k; the smallest of them moves down to rest.
            int low = top.top();
            top.pop();
            rest.push(low);
            restN++;
            top.push(x);
            topSum += x - low;
        } else {
            rest.push(x);
            restN++;
        }
        long long best = topSum;  // viz: add
        (void)best;
    }

    void remove(int x) {
        clean();
        if (topN > 0 && x >= top.top()) {
            // x is one of the best k: mark it gone, then the best of rest moves up.
            goneTop[x]++;
            topN--;
            topSum -= x;
            clean();
            if (restN > 0) {
                int up = rest.top();
                rest.pop();
                restN--;
                top.push(up);
                topN++;
                topSum += up;
            }
        } else {
            goneRest[x]++;
            restN--;
        }
        long long best = topSum;  // viz: remove
        (void)best;
    }

    long long bestSum() { return topSum; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    TopBoard board(k);
    string out;
    for (int i = 0; i < q; i++) {
        int op;
        cin >> op;
        if (op == 1) {
            int x;
            cin >> x;
            board.add(x);
        } else if (op == 2) {
            int x;
            cin >> x;
            board.remove(x);
        } else {
            out += to_string(board.bestSum());
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
