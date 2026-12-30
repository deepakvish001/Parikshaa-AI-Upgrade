#include <bits/stdc++.h>
using namespace std;

// What a node holds of one book.
struct Copy {
    int version;
    string shelf;
};

// One node. The program takes it down and up again, and counts the calls.
struct Node {
    inline static int calls = 0;
    bool up = true;
    map<string, Copy> copies;

    // Stores the copy; false when the node is down.
    bool put(const string& book, int version, const string& shelf) {
        calls++;
        if (up) copies[book] = Copy{version, shelf};
        return up;
    }

    // The node's copy, version 0 and shelf "-" when it never got the book, or nullopt when the node is down.
    optional<Copy> get(const string& book) {
        calls++;
        if (!up) return nullopt;
        return copies.count(book) ? copies[book] : Copy{0, "-"};
    }
};

class Shelves {
public:
    Shelves(vector<Node*> nodes, int w, int r) {
        // TODO: keep what you need
    }

    bool write(const string& book, int version, const string& shelf) {
        return false;
    }

    optional<Copy> read(const string& book, int start) {
        return nullopt;
    }
};

// ---- The program around your class. ----
int main() {
    int q, n, w, r;
    cin >> q >> n >> w >> r;
    vector<Node> servers(n);
    vector<Node*> nodes;
    for (Node& node : servers) nodes.push_back(&node);
    Shelves shelves(nodes, w, r);
    int version = 0;
    for (int i = 1; i < q; i++) {
        string kind;
        cin >> kind;
        Node::calls = 0;
        if (kind == "down" || kind == "up") {
            int node;
            cin >> node;
            servers[node].up = kind == "up";
            continue;
        }
        string book;
        cin >> book;
        if (kind == "write") {
            string shelf;
            cin >> shelf;
            version++;
            bool ok = shelves.write(book, version, shelf);
            cout << (ok ? "stored" : "failed") << " v" << version;
        } else {
            int start;
            cin >> start;
            optional<Copy> copy = shelves.read(book, start);
            if (copy) cout << copy->shelf << " v" << copy->version;
            else cout << "no quorum";
        }
        cout << " calls " << Node::calls << "\n";
    }
}
