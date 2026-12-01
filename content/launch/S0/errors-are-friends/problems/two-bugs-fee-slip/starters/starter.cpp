#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int f;
    cin >> name >> f;   // the student's name and the fee are already read

    // this runs, but gives a Wrong Answer: find and fix the 2 bugs
    cout << "Studnet: " << name << "\n";
    cout << "Fee: Rs." << f << "\n";

    return 0;
}
