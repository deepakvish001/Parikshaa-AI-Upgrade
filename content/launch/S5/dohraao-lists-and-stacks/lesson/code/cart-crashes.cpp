#include <bits/stdc++.h>
using namespace std;

// Carts on one rail. A positive value moves right, a negative value moves left;
// the size is the absolute value. When a right-mover meets a left-mover, the
// smaller one breaks; equal sizes both break. Carts moving the same way never meet.
vector<int> survivors(const vector<int>& carts, long long& fights) {
    vector<int> st;                       // used as a stack: the carts still on the rail
    for (int c : carts) {
        bool alive = true;
        while (alive && c < 0 && !st.empty() && st.back() > 0) {
            fights++;
            if (st.back() < -c) st.pop_back();          // the one on top breaks
            else if (st.back() == -c) { st.pop_back(); alive = false; }
            else alive = false;                          // the new cart breaks
        }
        if (alive) st.push_back(c);
    }
    return st;
}

void show(const vector<int>& carts) {
    long long fights = 0;
    vector<int> r = survivors(carts, fights);
    cout << "[";
    for (int i = 0; i < (int)carts.size(); i++) cout << (i ? " " : "") << carts[i];
    cout << "] -> [";
    for (int i = 0; i < (int)r.size(); i++) cout << (i ? " " : "") << r[i];
    cout << "], meetings " << fights << "\n";
}

int main() {
    show({5, 8, -6, 3, -3});
    show({-2, -1, 4, 6});
    show({2, 3, -10, 1});
    show({7, -7});
    // 100000 carts: each cart is pushed once and popped at most once.
    vector<int> big(100000);
    unsigned int x = 99;
    for (auto& v : big) {
        x = x * 1103515245u + 12345u;
        int size = 1 + (x >> 16) % 1000;
        v = ((x >> 8) & 1) ? size : -size;
    }
    long long fights = 0;
    vector<int> r = survivors(big, fights);
    long long left = 0;
    for (int v : r) if (v < 0) left++;
    cout << "100000 carts: " << r.size() << " survive (" << left << " moving left), " << fights << " meetings\n";
    return 0;
}
