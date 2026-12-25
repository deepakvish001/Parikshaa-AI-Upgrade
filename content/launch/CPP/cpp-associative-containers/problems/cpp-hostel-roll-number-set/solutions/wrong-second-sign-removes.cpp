#include <iostream>
#include <set>
#include <vector>
using namespace std;

set<int> presentList(const vector<int>& signs) {
    set<int> present;
    for (int roll : signs)
        if (!present.insert(roll).second) present.erase(roll);
    return present;
}

int main() {
    int n;
    cin >> n;
    vector<int> signs(n);
    for (int i = 0; i < n; i++) cin >> signs[i];
    set<int> present = presentList(signs);
    cout << present.size() << '\n';
    const char* gap = "";
    for (int roll : present) {
        cout << gap << roll;
        gap = " ";
    }
    cout << '\n';
    return 0;
}
