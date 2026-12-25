#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

const long long M = 1000003;

long long negateValue(long long v) {
    return (M - v) % M;
}

struct Counter {
    long long times = 0;
    long long operator()(long long v) {
        times++;
        return (v + times) % M;
    }
};

class Panel {
    using Action = function<long long(long long)>;
    vector<Action> buttons, saved;

public:
    Panel(int n) : buttons(n + 1), saved(n + 1) {}
    void setAdd(int b, long long x) {
        buttons[b] = [x](long long v) { return (v + x) % M; };
    }
    void setMul(int b, long long x) {
        buttons[b] = [x](long long v) { return v * x % M; };
    }
    void setNeg(int b) { buttons[b] = &negateValue; }
    void setCount(int b) { buttons[b] = Counter{}; }
    void clearButton(int b) { buttons[b] = nullptr; }
    void copyButton(int a, int b) {
        Action old = buttons[a];
        if (!old) {
            buttons[b] = nullptr;
            return;
        }
        buttons[b] = [old](long long v) mutable { return old(v); };
    }
    bool press(int b, long long& v) {
        if (!buttons[b]) return false;
        v = buttons[b](v);
        return true;
    }
    void save() { saved = buttons; }
    void restore() { buttons = saved; }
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
