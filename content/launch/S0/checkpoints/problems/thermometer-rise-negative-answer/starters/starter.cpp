#include <bits/stdc++.h>
using namespace std;

int main() {
    int morning; cin >> morning;   // the morning reading is already read
    int noon; cin >> noon;   // the noon reading is already read

    // this shows a wrong line: find and fix the bug
    int rise = morning - noon;
    cout << "Rise: " << rise << " degrees\n";
    return 0;
}
