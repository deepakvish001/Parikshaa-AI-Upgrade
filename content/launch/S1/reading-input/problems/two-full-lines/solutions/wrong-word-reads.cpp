#include <iostream>
#include <string>
using namespace std;

int main() {
    string first, second;
    cin >> first >> second;   // a word read stops at the first space: these are the first 2 words of line 1
    cout << second << "\n";
    cout << first << "\n";
    return 0;
}
