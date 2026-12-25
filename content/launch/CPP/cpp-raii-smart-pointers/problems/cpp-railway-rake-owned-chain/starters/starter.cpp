#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Coach {
    static int alive;
    int no;
    unique_ptr<Coach> next;
    Coach(int n) : no(n) { alive++; }
    ~Coach() { alive--; }
};
int Coach::alive = 0;

// Write the class Rake here: the operations named in the statement.
class Rake {
public:
    void addFront(int no) {}
    void addBack(int no) {}
    void removeFront() {}
    void reverse() {}
    void removeAll(int no) {}
    void couple(Rake& other) {}
    int length() const { return 0; }
    int front() const { return -1; }
    int back() const { return -1; }
    vector<int> numbers() const { return {}; }
};

int main() {
    int q;
    cin >> q;
    Rake rakes[3];
    while (q--) {
        int op, r;
        cin >> op >> r;
        Rake& rake = rakes[r];
        if (op == 3) rake.removeFront();
        else if (op == 4) rake.reverse();
        else {
            int x;
            cin >> x;
            if (op == 1) rake.addFront(x);
            else if (op == 2) rake.addBack(x);
            else if (op == 5) rake.removeAll(x);
            else rake.couple(rakes[x]);
        }
        cout << rake.length() << ' ' << rake.front() << ' ' << rake.back() << ' ' << Coach::alive << '\n';
    }
    for (int r = 1; r <= 2; r++) {
        cout << "rake";
        for (int no : rakes[r].numbers()) cout << ' ' << no;
        cout << '\n';
    }
    return 0;
}
