#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Counted {
    static int alive;
    Counted() { alive++; }
    Counted(const Counted&) { alive++; }
    ~Counted() { alive--; }
};
int Counted::alive = 0;

struct Nurse : Counted {
    int id;
    weak_ptr<Nurse> buddy;
    explicit Nurse(int id) : id(id) {}
};

void unlink(const shared_ptr<Nurse>& a) {
    if (shared_ptr<Nurse> old = a->buddy.lock()) old->buddy.reset();
    a->buddy.reset();
}

void pairUp(const shared_ptr<Nurse>& a, const shared_ptr<Nurse>& b) {
    unlink(a);
    unlink(b);
    a->buddy = b;
    b->buddy = a;
}

shared_ptr<Nurse> buddyOf(const shared_ptr<Nurse>& a) { return a->buddy.lock(); }

int main() {
    int n, q;
    cin >> n >> q;
    vector<shared_ptr<Nurse>> post(n + 1);
    shared_ptr<Nurse> onCall;
    int last = 0;
    while (q--) {
        string op;
        cin >> op;
        int res = 0, i = 0, j = 0;
        if (op != "free") cin >> i;
        if (op == "join") {
            post[i] = make_shared<Nurse>(++last);
            res = last;
        } else if (op == "leave") {
            post[i].reset();
        } else if (op == "pair") {
            cin >> j;
            if (post[i] && post[j]) {
                pairUp(post[i], post[j]);
                res = 1;
            }
        } else if (op == "ask") {
            if (post[i]) {
                shared_ptr<Nurse> b = buddyOf(post[i]);
                if (b) res = b->id;
            }
        } else if (op == "hold") {
            onCall = post[i];
            if (onCall) res = onCall->id;
        } else {
            onCall.reset();
        }
        cout << res << ' ' << Counted::alive << '\n';
    }
    return 0;
}
