#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int f;
    long long c;                                            // up to 10^12: needs 64 bits
    cin >> f >> c;                                          // viz: numbers
    string name;
    getline(cin >> ws, name);                               // viz: name
    string village;
    cin >> village;                                         // viz: village
    cout << "Card " << c << "\n";                           // viz: card
    cout << "Head: " << name << ", " << village << "\n";    // viz: head
    cout << "Members: " << f << "\n";                       // viz: members
    return 0;
}
