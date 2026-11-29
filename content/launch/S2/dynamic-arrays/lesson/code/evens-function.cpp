#include <bits/stdc++.h>
using namespace std;

// Takes a list, returns a NEW list with only the even values.
vector<int> evensOnly(const vector<int>& v) {
    vector<int> out;
    for (int x : v)
        if (x % 2 == 0) out.push_back(x);
    return out;
}

// Changes the caller's list: doubles every value.
void doubleAll(vector<int>& v) {
    for (int& x : v) x *= 2;
}

int main() {
    vector<int> v = {3, 8, 5, 6, 10, 1};
    vector<int> e = evensOnly(v);
    cout << "evens:";
    for (int x : e) cout << ' ' << x;
    cout << '\n';
    doubleAll(e);
    cout << "doubled:";
    for (int x : e) cout << ' ' << x;
    cout << "\noriginal size " << v.size() << '\n';
    return 0;
}
