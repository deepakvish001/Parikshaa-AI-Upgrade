#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Node {
    static int alive;
    int key;
    unique_ptr<Node> left, right;
    explicit Node(int key) : key(key) { alive++; }
    Node(const Node&) = delete;
    ~Node() { alive--; }
};
int Node::alive = 0;

// Write the class Chart here: add(x), cut(x), depth(x).
class Chart {
public:
    bool add(int x) { return false; }
    int cut(int x) { return 0; }
    int depth(int x) { return 0; }
};

int main() {
    int q;
    cin >> q;
    Chart chart;
    while (q--) {
        string op;
        int x;
        cin >> op >> x;
        int res;
        if (op == "add")
            res = chart.add(x);
        else if (op == "cut")
            res = chart.cut(x);
        else
            res = chart.depth(x);
        cout << res << ' ' << Node::alive << '\n';
    }
    return 0;
}
