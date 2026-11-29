#include <iostream>
using namespace std;

int main() {
    int total, people, absent;
    cin >> total >> people >> absent;   // the bill, the eaters and the absent members are already read

    // this runs, but gives a Runtime Error: find and fix the bug
    int share = total / absent;
    cout << share << "\n";

    return 0;
}
