#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;               // empty: size 0
    v.push_back(40);             // add at the end
    v.push_back(15);
    v.push_back(72);
    cout << "size " << v.size() << '\n';
    cout << "v[1] = " << v[1] << ", last = " << v.back() << '\n';
    v[1] = 16;                   // change by index, like an array
    v.pop_back();                // remove the last one
    for (int i = 0; i < (int)v.size(); i++) cout << (i ? " " : "") << v[i];
    cout << '\n';
    return 0;
}
