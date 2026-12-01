#include <bits/stdc++.h>
using namespace std;

struct Node {
    int card;
    Node* next;
};

Node* head = nullptr;

// Wrong (too slow): no tail pointer. Every join walks from the head to the last person,
// so a day of 5 * 10^4 joins costs about 1.25 * 10^9 pointer steps over scattered nodes.
void join(int v) {
    Node* x = new Node{v, nullptr};
    if (head == nullptr) {
        head = x;
        return;
    }
    Node* last = head;
    while (last->next != nullptr) last = last->next;
    last->next = x;
}

void vip(int v) { head = new Node{v, head}; }

int serve() {
    if (head == nullptr) return 0;
    int card = head->card;
    head = head->next;
    return card;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int q;
        cin >> q;
        head = nullptr;
        while (q--) {
            string op;
            cin >> op;
            if (op == "join") {
                int v;
                cin >> v;
                join(v);
            } else if (op == "vip") {
                int v;
                cin >> v;
                vip(v);
            } else {
                int got = serve();
                out += (got != 0 ? to_string(got) : string("empty")) + "\n";
            }
        }
        string line;
        for (Node* cur = head; cur != nullptr; cur = cur->next) {
            if (!line.empty()) line += ' ';
            line += to_string(cur->card);
        }
        out += (line.empty() ? string("empty") : line) + "\n";
    }
    cout << out;
    return 0;
}
