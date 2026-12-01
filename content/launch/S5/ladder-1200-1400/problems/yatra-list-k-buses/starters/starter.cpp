#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

// Cut the chain into k parts (some may be nullptr), sizes differing by at most 1,
// the bigger parts first. Return the k heads.
vector<Node*> splitIntoBuses(Node* head, int k) {
    // TODO: your code here
    return vector<Node*>(k, nullptr);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
