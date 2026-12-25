#include <deque>
#include <iostream>
using namespace std;

// Write the class WindowQueue here with a constructor WindowQueue(int cap).
class WindowQueue {
public:
    WindowQueue(int cap) {}
    int joinBack(int t) { return 0; }
    int joinFront(int t) { return 0; }
    int serve() { return 0; }
    int giveUp() { return 0; }
    int size() const { return 0; }
};

int main() {
    int cap, q;
    cin >> cap >> q;
    WindowQueue first(cap), second(cap);
    while (q--) {
        int w, kind, t = 0;
        cin >> w >> kind;
        if (kind <= 2) cin >> t;
        WindowQueue& line = w == 1 ? first : second;
        int res = kind == 1 ? line.joinBack(t) : kind == 2 ? line.joinFront(t) : kind == 3 ? line.serve() : line.giveUp();
        cout << res << ' ' << line.size() << '\n';
    }
    return 0;
}
