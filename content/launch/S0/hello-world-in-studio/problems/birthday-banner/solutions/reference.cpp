#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    int age;
    cin >> name >> age;                                      // viz: read
    cout << "Happy Birthday, " << name << "!" << "\n";       // viz: wish
    cout << "You are " << age << " today." << "\n";          // viz: age
    return 0;
}
