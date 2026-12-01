#include <bits/stdc++.h>
using namespace std;

int main() {
    string d = "2026-11-29";
    // substr(start, LENGTH)
    cout << "year " << d.substr(0, 4) << '\n';
    cout << "month " << d.substr(5, 2) << '\n';
    cout << "day " << d.substr(8, 2) << '\n';
    cout << "from 5 to the end: " << d.substr(5) << '\n';
    return 0;
}
