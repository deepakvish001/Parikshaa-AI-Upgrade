#include <bits/stdc++.h>
using namespace std;

// Put plate x on top of the stack: the top is the END of the vector.
void pushPlate(vector<long long>& s, long long x) {
    s.push_back(x);  // viz: push
}

// Take the top plate off and return its number as text, or EMPTY.
string popPlate(vector<long long>& s) {
    if (s.empty()) return "EMPTY";
    long long x = s.back(); s.pop_back();  // viz: pop
    return to_string(x);
}

// Return the number of the top plate as text without removing it, or EMPTY.
string topPlate(const vector<long long>& s) {
    if (s.empty()) return "EMPTY";
    long long x = s.back();  // viz: top
    return to_string(x);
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
