#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    cin >> name;   // the student's name is already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    cout << "Welcome, " << "name" << "!" << "\n";

    return 0;
}
