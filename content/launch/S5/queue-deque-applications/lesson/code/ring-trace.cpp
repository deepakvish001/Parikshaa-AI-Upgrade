#include <bits/stdc++.h>
using namespace std;

// The dry run: a ring of 4 slots. After every operation, print the slots
// ('.' = free), front, count and the slot where the next push will go.
int a[4], n = 4, front_ = 0, cnt = 0;

bool used(int s) { return (s - front_ + n) % n < cnt; }   // is slot s between front and rear?

void show(const string &op) {
    cout << op << " slots [";
    for (int s = 0; s < n; s++) {
        if (s) cout << " ";
        if (used(s)) cout << a[s]; else cout << ".";
    }
    cout << "] front=" << front_ << " count=" << cnt << " rear=" << (front_ + cnt) % n << "\n";
}

int main() {
    show("start:");
    vector<int> ops = {1, 2, 3, 0, 0, 4, 5, 6, 7, 0};      // 0 means pop
    for (int x : ops) {
        if (x == 0) {
            int v = a[front_];
            front_ = (front_ + 1) % n;
            cnt--;
            show("pop " + to_string(v) + ":");
        } else if (cnt == n) {
            show("push " + to_string(x) + " FULL:");
        } else {
            a[(front_ + cnt) % n] = x;
            cnt++;
            show("push " + to_string(x) + ":");
        }
    }
    return 0;
}
