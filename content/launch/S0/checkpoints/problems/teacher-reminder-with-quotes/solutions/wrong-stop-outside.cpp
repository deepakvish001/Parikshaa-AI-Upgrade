#include <bits/stdc++.h>
using namespace std;

int main() {
    string name; cin >> name;   // the student's name is already read
    int k; cin >> k;   // the number of charts is already read  // viz: read

    string line = "Ma'am said: \"" + name + ", bring " + to_string(k) + " charts\".";  // viz: build
    cout << line << "\n";  // viz: show
    return 0;
}
