#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;                                              // viz: read
    string path = "D:\\Projects\\" + name + "\\code";         // viz: build
    cout << path << "\n";                                     // viz: print
    return 0;
}
