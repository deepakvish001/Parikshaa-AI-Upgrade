#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    int cups;
    cin >> name >> cups;                      // viz: read
    cout << "Order for: " << name << "\n";    // viz: order
    cout << "Cups: " << cups << "\n";         // viz: cups
    cout << "Thank you!" << "\n";             // viz: thanks
    return 0;
}
