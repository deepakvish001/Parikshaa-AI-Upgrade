#include <iostream>
using namespace std;

int main() {
    int a;
    cin >> a;   // the patient's age is already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    cout << "Enter your age:" << "\n";
    cout << "Age: " << a << "\n";

    return 0;
}
