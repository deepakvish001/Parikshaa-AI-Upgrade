#include <iostream>
using namespace std;

int main() {
    int age;
    cin >> age;
    if (age > 18) {          // "18 or more" needs >=; a person who is exactly 18 is turned away
        cout << "Can vote\n";
    } else {
        cout << "Cannot vote yet\n";
    }
    return 0;
}
