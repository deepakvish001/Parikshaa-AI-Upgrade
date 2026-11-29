#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int hindi, science, maths;
    cin >> hindi >> science >> maths;                                                  // viz: read
    string line = to_string(hindi) + " " + to_string(science) + " " + to_string(maths);   // viz: build
    cout << line << "\n";                                                             // viz: print
    return 0;
}
