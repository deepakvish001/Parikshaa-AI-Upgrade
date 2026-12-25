#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

// Write the class MessHall here.
class MessHall {
public:
    MessHall(int k) {}
    void join(int line, int roll) {}
    pair<int, int> serve() { return {0, 0}; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    MessHall hall(k);
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int line, roll;
            cin >> line >> roll;
            hall.join(line, roll);
        } else {
            pair<int, int> s = hall.serve();
            cout << s.first << ' ' << s.second << '\n';
        }
    }
    return 0;
}
