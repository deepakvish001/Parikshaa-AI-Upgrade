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

class Chart {
    unique_ptr<Node> root;

    unique_ptr<Node>* place(int x, int& level) {
        unique_ptr<Node>* p = &root;
        level = 1;
        while (*p && (*p)->key != x) {
            p = x < (*p)->key ? &(*p)->left : &(*p)->right;
            level++;
        }
        return p;
    }

    static int below(const Node* n) {
        if (!n) return 0;
        return 1 + below(n->left.get()) + below(n->right.get());
    }

public:
    bool add(int x) {
        int level;
        unique_ptr<Node>* p = place(x, level);
        if (*p) return false;
        *p = make_unique<Node>(x);
        return true;
    }
    int cut(int x) {
        int level;
        unique_ptr<Node>* p = place(x, level);
        if (!*p) return 0;
        unique_ptr<Node> l = move((*p)->left);
        unique_ptr<Node> r = move((*p)->right);
        if (l) {
            Node* m = l.get();
            while (m->right) m = m->right.get();
            m->right = move(r);
            *p = move(l);
        } else {
            *p = move(r);
        }
        return 1;
    }
    int depth(int x) {
        int level;
        return *place(x, level) ? level : 0;
    }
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
