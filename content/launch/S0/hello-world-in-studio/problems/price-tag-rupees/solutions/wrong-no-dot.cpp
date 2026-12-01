#include <iostream>
#include <string>
using namespace std;

int main() {
    string item;
    int p;
    cin >> item >> p;
    cout << item << ": Rs " << p << "/-" << "\n";   // the dot after Rs is missing
    return 0;
}
