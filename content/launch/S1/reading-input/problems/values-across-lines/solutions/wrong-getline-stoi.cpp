#include <iostream>
#include <string>
using namespace std;

int main() {
    string l1, l2, l3, l4;
    getline(cin, l1);
    getline(cin, l2);
    getline(cin, l3);
    getline(cin, l4);
    // expects exactly one number per line: a blank line makes stoi throw, "120 450" gives only 120
    cout << stoi(l1) << " " << stoi(l2) << " " << stoi(l3) << " " << stoi(l4) << "\n";
    return 0;
}
