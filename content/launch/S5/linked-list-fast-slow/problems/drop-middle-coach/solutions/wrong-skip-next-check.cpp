#include <bits/stdc++.h>
using namespace std;

struct Node {
    int code;
    Node* nextNode;
};

Node* deleteMiddle(Node* head) {
    Node dummy{0, head};
    Node* slow = &dummy;
    Node* fast = head;
    // BUG: fast->next is not checked before fast->next->next. When fast stands on the last coach
    // (n = 1, or any odd n at the end), fast->next is null and reading null->nextNode crashes.
    while (fast->nextNode->nextNode != nullptr) {
        slow = slow->nextNode;
        fast = fast->nextNode->nextNode;
    }
    slow->nextNode = slow->nextNode->nextNode;
    return dummy.nextNode;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, h;
        cin >> n >> h;
        vector<Node> node(n + 1);
        for (int i = 1; i <= n; i++) cin >> node[i].code;
        for (int i = 1; i <= n; i++) {
            int j;
            cin >> j;
            node[i].nextNode = j == 0 ? nullptr : &node[j];
        }
        Node* head = deleteMiddle(&node[h]);
        if (head == nullptr) out += "empty\n";
        for (Node* cur = head; cur != nullptr; cur = cur->nextNode) {
            out += to_string(cur->code);
            out += cur->nextNode != nullptr ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
