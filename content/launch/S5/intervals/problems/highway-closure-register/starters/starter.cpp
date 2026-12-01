#include <bits/stdc++.h>
using namespace std;

// ops: in order; ('C', l, r) closes [l, r), ('O', l, r) opens [l, r), ('Q', p, 0) asks which
// closed stretch holds point p. Return one output line per operation:
//   after C or O: "count total" (closed stretches, total closed length)
//   after Q: "a b" for the closed stretch [a, b) that holds p, or "-1"
vector<string> closureRegister(const vector<tuple<char, int, int>>& ops) {
    // TODO: your code here
    return vector<string>(ops.size(), "0 0");
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
