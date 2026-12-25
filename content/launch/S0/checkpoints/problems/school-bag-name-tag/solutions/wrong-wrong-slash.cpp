#include <bits/stdc++.h>
using namespace std;

int main() {
    int cls; cin >> cls;   // the class number is already read
    string sec; cin >> sec;   // the section letter is already read
    int roll; cin >> roll;   // the roll number is already read  // viz: read

    cout << cls << "-" << sec << "\\" << roll << "\n";  // viz: code
    cout << "Class " << cls << ", Section " << sec << ", Roll " << roll << "\n";  // viz: words
    return 0;
}
