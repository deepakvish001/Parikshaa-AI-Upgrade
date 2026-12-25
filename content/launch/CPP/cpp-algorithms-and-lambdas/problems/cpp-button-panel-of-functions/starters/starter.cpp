#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

const long long M = 1000003;

// Write the class Panel here.
class Panel {
public:
    Panel(int n) {}
    void setAdd(int b, long long x) {}
    void setMul(int b, long long x) {}
    void setNeg(int b) {}
    void setCount(int b) {}
    void clearButton(int b) {}
    void copyButton(int a, int b) {}
    bool press(int b, long long& v) { return false; }
    void save() {}
    void restore() {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long v;
    cin >> n >> q >> v;
    Panel panel(n);
    while (q--) {
        string op;
        cin >> op;
        if (op == "save") {
            panel.save();
            continue;
        }
        if (op == "restore") {
            panel.restore();
            continue;
        }
        int b;
        cin >> b;
        if (op == "add" || op == "mul") {
            long long x;
            cin >> x;
            if (op == "add") panel.setAdd(b, x);
            else panel.setMul(b, x);
        } else if (op == "neg") {
            panel.setNeg(b);
        } else if (op == "count") {
            panel.setCount(b);
        } else if (op == "clear") {
            panel.clearButton(b);
        } else if (op == "copy") {
            int to;
            cin >> to;
            panel.copyButton(b, to);
        } else {
            if (panel.press(b, v)) cout << v << '\n';
            else cout << "empty\n";
        }
    }
    cout << "final " << v << '\n';
    return 0;
}
