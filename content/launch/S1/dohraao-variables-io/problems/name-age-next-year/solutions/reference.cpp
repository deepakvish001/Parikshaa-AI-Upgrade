#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    getline(cin, name);                                              // viz: name
    int age;
    cin >> age;                                                      // viz: age
    int next_age = age + 1;                                          // viz: next
    cout << name << " will be " << next_age << " next year.\n";      // viz: print
    return 0;
}
