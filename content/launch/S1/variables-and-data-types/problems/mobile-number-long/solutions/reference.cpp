#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m;
    string name;
    cin >> m >> name;                                        // viz: read
    string line = "Call " + name + " at " + to_string(m);    // viz: line
    cout << line << "\n";                                    // viz: print
    return 0;
}
