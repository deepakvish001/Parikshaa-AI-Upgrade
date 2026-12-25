#include <iostream>
#include <queue>
#include <unordered_map>
#include <map>
using namespace std;

// Write the class Ward here: admit, change, leave, next and waiting.
class Ward {
public:
    void admit(int id, int level) {}
    void change(int id, int level) {}
    void leave(int id) {}
    int next() { return 0; }
    int waiting() { return 0; }
};

int main() {
    int q;
    cin >> q;
    Ward ward;
    while (q--) {
        char op;
        cin >> op;
        if (op == 'N') {
            cout << ward.next() << '\n';
            continue;
        }
        int id, level = 0;
        cin >> id;
        if (op == 'L') {
            ward.leave(id);
            continue;
        }
        cin >> level;
        if (op == 'A') ward.admit(id, level);
        else ward.change(id, level);
    }
    cout << "waiting " << ward.waiting() << '\n';
    return 0;
}
