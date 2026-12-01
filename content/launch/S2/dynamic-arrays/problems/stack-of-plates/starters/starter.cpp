#include <bits/stdc++.h>
using namespace std;

// Put plate x on top of the stack. Tip: let the top be the END of the vector.
void pushPlate(vector<long long>& s, long long x) {
    // TODO: your code here
}

// Take the top plate off and return its number as text, or "EMPTY".
string popPlate(vector<long long>& s) {
    // TODO: your code here
    return "EMPTY";
}

// Return the number of the top plate as text without removing it, or "EMPTY".
string topPlate(const vector<long long>& s) {
    // TODO: your code here
    return "EMPTY";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> s;
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "push") {
            long long x;
            cin >> x;
            pushPlate(s, x);
        } else if (op == "pop") {
            out += popPlate(s) + "\n";
        } else if (op == "top") {
            out += topPlate(s) + "\n";
        } else {
            out += to_string(s.size()) + "\n";
        }
    }
    cout << out;
    return 0;
}
