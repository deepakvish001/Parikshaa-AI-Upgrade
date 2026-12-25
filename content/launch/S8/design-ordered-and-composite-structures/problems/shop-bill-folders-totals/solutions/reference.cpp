#include <bits/stdc++.h>
using namespace std;

class BillFolders {
    struct Node {
        bool folder;
        long long sum = 0;
        map<string, Node*> kids;
        Node(bool f) : folder(f) {}
    };
    Node* root = new Node(true);

    static vector<string> split(const string& path) {
        vector<string> names;
        string name;
        stringstream in(path);
        while (getline(in, name, '/'))
            if (!name.empty()) names.push_back(name);
        return names;
    }
    // root and the nodes along the first `count` names; empty when one is missing
    vector<Node*> chain(const vector<string>& names, size_t count) {
        vector<Node*> nodes{root};
        for (size_t i = 0; i < count; i++) {
            auto it = nodes.back()->kids.find(names[i]);
            if (it == nodes.back()->kids.end()) return {};
            nodes.push_back(it->second);
        }
        return nodes;
    }

public:
    int save(const string& path, int amount) {
        vector<string> names = split(path);
        Node* node = root;
        for (size_t i = 0; i < names.size(); i++) {
            auto it = node->kids.find(names[i]);
            if (it == node->kids.end()) break;
            node = it->second;
            if (node->folder == (i + 1 == names.size())) return 0;
        }
        node = root;
        vector<Node*> nodes{root};
        for (size_t i = 0; i < names.size(); i++) {
            Node*& child = node->kids[names[i]];
            if (!child) child = new Node(i + 1 < names.size());
            node = child;
            nodes.push_back(node);
        }
        long long change = amount - node->sum;
        for (Node* each : nodes) each->sum += change;
        return 1;  // viz: save
    }
    long long total(const string& path) {
        vector<string> names = split(path);
        vector<Node*> nodes = chain(names, names.size());
        long long found = nodes.empty() ? 0 : nodes.back()->sum;
        return found;  // viz: ask
    }
    int move(const string& src, const string& dst) {
        vector<string> a = split(src), b = split(dst);
        vector<Node*> from = chain(a, a.size()), to = chain(b, b.size() - 1);
        bool inside = b.size() >= a.size() && equal(a.begin(), a.end(), b.begin());
        if (from.empty() || to.empty() || !to.back()->folder || to.back()->kids.count(b.back()) || inside) return 0;
        Node* node = from.back();
        from.pop_back();
        from.back()->kids.erase(a.back());
        for (Node* each : from) each->sum -= node->sum;
        to.back()->kids[b.back()] = node;
        for (Node* each : to) each->sum += node->sum;
        return 1;  // viz: move
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    BillFolders folders;
    while (q--) {
        char op;
        string path, dst;
        cin >> op >> path;
        if (op == 'S') {
            int amount;
            cin >> amount;
            cout << folders.save(path, amount) << '\n';
        } else if (op == 'T') {
            cout << folders.total(path) << '\n';
        } else {
            cin >> dst;
            cout << folders.move(path, dst) << '\n';
        }
    }
    return 0;
}
