#include <bits/stdc++.h>
using namespace std;

// Precedence: ^ binds tightest, then * /, then + -. A letter (a leaf) never needs brackets: level 4.
int precOf(char c) {
    if (c == '+' || c == '-') return 1;
    if (c == '*' || c == '/') return 2;
    if (c == '^') return 3;
    return 4;
}

string fewestBrackets(const string& s) {
    int n = s.size();
    vector<int> left(n, -1), right(n, -1), stk;
    vector<char> wrap(n, 0);  // wrap[i]: the operand that ends at index i needs brackets
    // 1) Rebuild the tree from postfix: every node is the index of its character.
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (precOf(c) < 4) {
            int b = stk.back(); stk.pop_back();  // right operand: pushed last
            int a = stk.back(); stk.pop_back();
            left[i] = a;
            right[i] = b;
            int p = precOf(c), pa = precOf(s[a]), pb = precOf(s[b]);
            // Left child: brackets if it is weaker, or equally strong under a right-associative ^.
            bool needLeft = pa < p || (pa == p && c == '^');
            // Right child: brackets if it is weaker, or equally strong under a left-associative + - * /.
            bool needRight = pb < p || (pb == p && c != '^');
            wrap[a] = needLeft;
            wrap[b] = needRight;  // viz: link
        }
        stk.push_back(i);
    }
    // 2) In-order walk with an explicit stack (the tree can be 10^5 levels deep).
    //    x >= 0: visit node x;  -1: write ')';  -2 - k: write the operator s[k].
    string out;
    out.reserve(3 * n);
    vector<int> todo = {stk[0]};
    while (!todo.empty()) {
        int x = todo.back(); todo.pop_back();
        if (x == -1) out += ')';
        else if (x < -1) out += s[-2 - x];
        else {
            if (wrap[x]) { out += '('; todo.push_back(-1); }
            if (left[x] == -1) out += s[x];
            else {
                todo.push_back(right[x]);
                todo.push_back(-2 - x);
                todo.push_back(left[x]);
            }
        }
    }
    string result = out;  // viz: done
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string s, out;
    for (int q = 0; q < t; q++) {
        cin >> s;
        out += fewestBrackets(s);
        out += '\n';
    }
    cout << out;
    return 0;
}
