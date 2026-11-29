#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;                                  // viz: read
    cout << "Dear " << name << "," << "\n";       // viz: greet
    cout << "\n";
    cout << "Your result is ready." << "\n";      // viz: body
    cout << "\n";
    cout << "Principal" << "\n";                  // viz: sign
    return 0;
}
