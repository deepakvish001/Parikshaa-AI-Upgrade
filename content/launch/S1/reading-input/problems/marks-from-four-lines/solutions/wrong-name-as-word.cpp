#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int m1 = 0, m2 = 0, m3 = 0;
    cin >> name;               // only the first word of the name
    cin >> m1 >> m2 >> m3;     // meets the second word, fails, all marks stay 0
    cout << name << ": total " << m1 + m2 + m3 << "\n";
    return 0;
}
