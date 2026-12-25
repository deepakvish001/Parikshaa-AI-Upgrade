#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Actor {
    static int alive;
    int id;
    explicit Actor(int id) : id(id) { alive++; }
    Actor(const Actor&) = delete;
    ~Actor() { alive--; }
};
int Actor::alive = 0;

// Write the class CallSheet here: CallSheet(int m), note(k, a), call(k), stale().
class CallSheet {
public:
    explicit CallSheet(int m) {}
    void note(int k, const shared_ptr<Actor>& a) {}
    shared_ptr<Actor> call(int k) { return nullptr; }
    int stale() { return 0; }
};

int main() {
    int n, m, q;
    cin >> n >> m >> q;
    vector<shared_ptr<Actor>> room(n + 1);
    shared_ptr<Actor> hand;
    CallSheet sheet(m);
    int last = 0;
    while (q--) {
        string op;
        cin >> op;
        int res = 0;
        if (op == "in") {
            int r;
            cin >> r;
            room[r] = make_shared<Actor>(++last);
            res = last;
        } else if (op == "out") {
            int r;
            cin >> r;
            room[r].reset();
        } else if (op == "note") {
            int k, r;
            cin >> k >> r;
            if (room[r]) {
                sheet.note(k, room[r]);
                res = 1;
            }
        } else if (op == "call") {
            int k;
            cin >> k;
            shared_ptr<Actor> a = sheet.call(k);
            if (a) res = a->id;
        } else if (op == "take") {
            int k;
            cin >> k;
            hand = sheet.call(k);
            if (hand) res = hand->id;
        } else if (op == "free") {
            hand.reset();
        } else {
            res = sheet.stale();
        }
        cout << res << ' ' << Actor::alive << '\n';
    }
    return 0;
}
