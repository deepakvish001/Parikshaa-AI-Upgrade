#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    cin >> name;   // the student's name is already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    cout << "Your class starts at 9\n";
    cout << "Good morning, " << name << "\n";

    return 0;
}
