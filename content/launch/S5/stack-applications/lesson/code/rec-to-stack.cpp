#include <bits/stdc++.h>
using namespace std;

// A binary tree in arrays: lc[v] and rc[v] are the children of v, 0 means none.
vector<int> lc, rc;

void preRec(int v, string& out) {
    if (v == 0) return;
    out += " " + to_string(v);
    preRec(lc[v], out);
    preRec(rc[v], out);
}

void inRec(int v, string& out) {
    if (v == 0) return;
    inRec(lc[v], out);
    out += " " + to_string(v);  // work AFTER the first call returns
    inRec(rc[v], out);
}

// Preorder with our own stack: pop a node, visit it, push right first so left comes out first.
string preStack(int root) {
    string out;
    vector<int> st = {root};
    while (!st.empty()) {
        int v = st.back(); st.pop_back();
        if (v == 0) continue;
        out += " " + to_string(v);
        st.push_back(rc[v]);
        st.push_back(lc[v]);
    }
    return out;
}

// Inorder with frames. A frame is (node, step): step 0 = "about to go left",
// step 1 = "back from the left, now visit and go right". This is what the call stack stores.
// It returns the sum of visited values and keeps the largest stack size seen.
long long inStack(int root, string* out, size_t& maxSize) {
    long long sum = 0;
    vector<pair<int, int>> st = {{root, 0}};
    maxSize = 1;
    while (!st.empty()) {
        auto& [v, step] = st.back();
        if (v == 0) { st.pop_back(); continue; }
        if (step == 0) {
            step = 1;                    // remember where to resume
            int left = lc[v];
            st.push_back({left, 0});     // the "call" on the left child
        } else {
            int node = v;
            st.pop_back();               // this frame is done after the right call starts
            sum += node;
            if (out) *out += " " + to_string(node);
            st.push_back({rc[node], 0}); // the "call" on the right child
        }
        maxSize = max(maxSize, st.size());
    }
    return sum;
}

int main() {
    //        1
    //      2   3
    //     4 5 6 7
    lc = {0, 2, 4, 6, 0, 0, 0, 0};
    rc = {0, 3, 5, 7, 0, 0, 0, 0};
    string a, b;
    preRec(1, a);
    cout << "preorder, recursion:" << a << "\n";
    cout << "preorder, own stack:" << preStack(1) << "\n";
    inRec(1, b);
    cout << "inorder, recursion: " << b << "\n";
    string c;
    size_t m;
    inStack(1, &c, m);
    cout << "inorder, frames:    " << c << "\n";

    // A chain of 1000000 nodes, each the left child of the one before: depth 1000000.
    // Recursion this deep can overflow the call stack; our stack lives on the heap.
    int n = 1000000;
    lc.assign(n + 1, 0);
    rc.assign(n + 1, 0);
    for (int v = 1; v < n; v++) lc[v] = v + 1;
    long long sum = inStack(1, nullptr, m);
    cout << "chain of " << n << " nodes: inorder sum " << sum << ", largest stack " << m << "\n";
}
