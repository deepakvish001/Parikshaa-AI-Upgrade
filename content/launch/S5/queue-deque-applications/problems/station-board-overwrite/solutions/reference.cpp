#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> slots;
int front_ = 0, cnt = 0;

void addNumber(int x) {
    // The next free slot is front + count, wrapped with % n.
    int rear = (front_ + cnt) % n;
    slots[rear] = x;
    if (cnt == n) {
        // Full: rear was the oldest number's slot, so x replaced it and the oldest is now the next slot.
        front_ = (front_ + 1) % n;  // viz: overwrite
    } else {
        cnt++;  // viz: add
    }
}

int dropOldest() {
    // Return the oldest number and remove it, or -1 when the board is empty.
    if (cnt == 0) return -1;
    int x = slots[front_];
    front_ = (front_ + 1) % n;
    cnt--;  // viz: drop
    return x;
}

int kthOldest(long long k) {
    // Only the cnt numbers from front are real; a bigger k has no answer.
    if (k > cnt) return -1;
    int slot = (int)((front_ + k - 1) % n);
    return slots[slot];  // viz: get
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> n >> q;
    slots.assign(n, 0);
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "A") {
            int x;
            cin >> x;
            addNumber(x);
        } else if (op == "D") {
            int x = dropOldest();
            out += (x == -1 ? string("EMPTY") : to_string(x));
            out += '\n';
        } else {
            long long k;
            cin >> k;
            int x = kthOldest(k);
            out += (x == -1 ? string("NONE") : to_string(x));
            out += '\n';
        }
    }
    if (cnt == 0) out += "EMPTY";
    for (int i = 0; i < cnt; i++) {
        if (i) out += ' ';
        out += to_string(slots[(front_ + i) % n]);
    }
    out += '\n';
    cout << out;
    return 0;
}
