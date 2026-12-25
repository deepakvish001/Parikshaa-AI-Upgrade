#include <bits/stdc++.h>
using namespace std;

class BillPad {
    vector<int> price, stk;
    vector<char> gone;
    priority_queue<pair<int, int>> heap;  // (price, -line)
    int live = 0;

public:
    int add(int p) {
        int line = price.size();
        price.push_back(p);
        gone.push_back(0);
        stk.push_back(line);
        heap.push({p, -line});
        live++;
        return live;  // viz: add
    }
    int undo() {
        if (!live) return 0;
        while (gone[stk.back()]) stk.pop_back();
        int line = stk.back();
        stk.pop_back();
        gone[line] = 1;
        live--;
        return price[line];  // viz: undo
    }
    int strikeCostliest() {
        if (!live) return 0;
        while (gone[-heap.top().second]) heap.pop();
        int line = -heap.top().second;
        heap.pop();
        gone[line] = 1;
        live--;
        return price[line];  // viz: strike
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    BillPad pad;
    while (q--) {
        char op;
        int p;
        cin >> op;
        if (op == 'A') {
            cin >> p;
            cout << pad.add(p) << '\n';
        } else {
            cout << (op == 'U' ? pad.undo() : pad.strikeCostliest()) << '\n';
        }
    }
    return 0;
}
