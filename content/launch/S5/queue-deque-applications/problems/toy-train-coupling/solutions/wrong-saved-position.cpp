#include <bits/stdc++.h>
using namespace std;

// The train lives in an array with room on both sides: coaches are in train[head..tail-1].
// Attaching at the front writes to head - 1, so the index of a coach never changes while it is attached.
vector<int> train;
int head = 0, tail = 0;
vector<int> at;  // coach number -> its index in train, or -1 when the coach is not attached

// Mistake: the position is saved when a coach is attached and never updated,
// so coaches already in the train keep their old numbers when the front changes.
vector<int> savedPos;

void attachFront(int x) {
    head--;
    train[head] = x;
    at[x] = head;
    savedPos[x] = 1;
}

void attachBack(int x) {
    train[tail] = x;
    at[x] = tail;
    tail++;
    savedPos[x] = tail - head;
}

int detachFront() {
    // Return the coach at the engine end and remove it, or -1 if the train is empty.
    if (head == tail) return -1;
    int x = train[head];
    at[x] = -1;
    head++;
    return x;
}

int detachBack() {
    if (head == tail) return -1;
    tail--;
    int x = train[tail];
    at[x] = -1;
    return x;
}

int positionOf(int x) {
    // Position from the engine, 1-based: how far the coach's index is from head, plus 1.
    if (at[x] == -1) return -1;
    int pos = savedPos[x];
    return pos;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    train.assign(2 * q + 2, 0);
    head = tail = q + 1;
    at.assign(100001, -1);
    savedPos.assign(100001, 0);
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "F" || op == "B" || op == "P") {
            int x;
            cin >> x;
            if (op == "F") attachFront(x);
            else if (op == "B") attachBack(x);
            else {
                int r = positionOf(x);
                out += (r == -1 ? string("GONE") : to_string(r));
                out += '\n';
            }
        } else {
            int x = (op == "f" ? detachFront() : detachBack());
            out += (x == -1 ? string("EMPTY") : to_string(x));
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
