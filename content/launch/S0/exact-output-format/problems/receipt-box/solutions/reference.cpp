#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string item;
    int p;
    cin >> item >> p;                                     // viz: read
    cout << "+----------------+" << "\n";
    cout << "| Chai Stall     |" << "\n";
    cout << "+----------------+" << "\n";                 // viz: box
    cout << "Item:\t" << item << "\n";                    // viz: item
    cout << "Total:\tRs. " << p << "/-" << "\n";          // viz: total
    cout << "\"Thank you, visit again!\"" << "\n";        // viz: thanks
    return 0;
}
