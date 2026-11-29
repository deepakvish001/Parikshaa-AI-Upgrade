#include <iostream>
#include <string>
using namespace std;

int main() {
    int ticket;       // too small: the largest int is 2147483647
    string name;
    cin >> ticket >> name;   // a bigger ticket fails to read: ticket = 2147483647, name stays empty
    cout << name << " holds ticket " << ticket << "\n";
    return 0;
}
