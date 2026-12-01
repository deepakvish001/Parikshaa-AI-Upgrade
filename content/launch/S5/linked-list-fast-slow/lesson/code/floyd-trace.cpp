#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

int main() {
    // 1 -> 2 -> 3 -> 4 -> 5 -> 6, and 6 points back to 3.
    vector<Node*> nodes;
    for (int v = 1; v <= 6; v++) nodes.push_back(new Node{v, nullptr});
    for (int i = 0; i < 5; i++) nodes[i]->next = nodes[i + 1];
    nodes[5]->next = nodes[2];
    Node* head = nodes[0];
    cout << "list: 1 2 3 4 5 6, then 6 -> 3\n";

    Node* slow = head;
    Node* fast = head;
    cout << "start: slow = " << slow->val << ", fast = " << fast->val << "\n";
    int step = 0;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        step++;
        cout << "step " << step << ": slow = " << slow->val << ", fast = " << fast->val;
        if (slow == fast) { cout << ": they meet\n"; break; }
        cout << "\n";
    }

    slow = head;  // phase 2: back to the head; fast stays at the meeting node
    cout << "reset slow to head: slow = " << slow->val << ", fast = " << fast->val << "\n";
    while (slow != fast) {
        slow = slow->next;
        fast = fast->next;
        cout << "move both: slow = " << slow->val << ", fast = " << fast->val;
        cout << (slow == fast ? ": cycle starts at " + to_string(slow->val) + "\n" : "\n");
    }

    int len = 1;
    for (Node* cur = slow->next; cur != slow; cur = cur->next) len++;
    cout << "cycle length = " << len << "\n";

    for (Node* p : nodes) delete p;
    return 0;
}
