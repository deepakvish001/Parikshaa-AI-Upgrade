#include <bits/stdc++.h>
using namespace std;

// The ring: slots (size cap), front = slot of the oldest item, cnt = items stored. 0 marks a free slot.
vector<int> slots;
int cap_ = 0, front_ = 0, cnt = 0;
long long copies = 0;  // items copied by all the growths so far

void grow() {
    // Make a ring twice as big and copy the items in queue order into slots 0..cnt-1.
    // Mistake: copies the raw slots 0..cap-1 as they are and keeps front, so after a wrap
    // the oldest items (before front in the old array) end up in the wrong place.
    vector<int> bigger(2 * cap_, 0);
    for (int i = 0; i < cap_; i++) bigger[i] = slots[i];
    copies += cnt;
    slots.swap(bigger);
    cap_ = 2 * cap_;
}

void pushItem(int x) {
    if (cnt == cap_) grow();
    int rear = (front_ + cnt) % cap_;
    slots[rear] = x;
    cnt++;
}

int popItem() {
    // Return the oldest item and free its slot, or -1 if the ring is empty.
    if (cnt == 0) return -1;
    int x = slots[front_];
    slots[front_] = 0;
    front_ = (front_ + 1) % cap_;
    cnt--;
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> cap_ >> q;
    slots.assign(cap_, 0);
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "P") {
            int x;
            cin >> x;
            pushItem(x);
        } else {
            int x = popItem();
            out += (x == -1 ? string("EMPTY") : to_string(x));
            out += '\n';
        }
    }
    out += to_string(cap_) + " " + to_string(front_) + " " + to_string(copies) + "\n";
    for (int i = 0; i < cap_; i++) {
        if (i) out += ' ';
        out += (slots[i] == 0 ? string(".") : to_string(slots[i]));
    }
    out += '\n';
    cout << out;
    return 0;
}
