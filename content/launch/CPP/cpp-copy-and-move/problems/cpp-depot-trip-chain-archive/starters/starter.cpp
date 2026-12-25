#include <iostream>
#include <utility>
#include <vector>
using namespace std;

struct Node {
    static long long alive, made;
    int stop;
    Node* next;
    Node(int s) : stop(s), next(nullptr) { alive++; made++; }
    Node(const Node&) = delete;
    ~Node() { alive--; }
};
long long Node::alive = 0;
long long Node::made = 0;

// Write the class TripChain here: add, dropFirst, length, total, first, and the rule of five.
class TripChain {
public:
    void add(int stop) {}
    void dropFirst() {}
    int length() const { return 0; }
    long long total() const { return 0; }
    int first() const { return -1; }
};

int main() {
    int k, q;
    cin >> k >> q;
    {
        vector<TripChain> boards(k + 1);
        vector<TripChain> archive;
        while (q--) {
            int op, a;
            cin >> op >> a;
            if (op == 1) {
                int x;
                cin >> x;
                boards[a].add(x);
            } else if (op == 2) {
                boards[a].dropFirst();
            } else if (op == 3 || op == 4) {
                int b;
                cin >> b;
                if (op == 3) boards[a] = boards[b];
                else boards[a] = std::move(boards[b]);
            } else if (op == 5) {
                archive.push_back(boards[a]);
            } else if (op == 6) {
                archive.push_back(std::move(boards[a]));
            } else {
                int i;
                cin >> i;
                boards[a] = archive[i];
            }
            const TripChain& c = boards[a];
            cout << c.length() << ' ' << c.first() << ' ' << c.total() << ' ' << Node::alive << ' ' << Node::made << '\n';
        }
    }
    cout << "end " << Node::alive << '\n';
    return 0;
}
