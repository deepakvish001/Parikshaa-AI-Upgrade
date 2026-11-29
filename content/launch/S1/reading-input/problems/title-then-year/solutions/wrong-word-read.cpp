#include <iostream>
#include <string>
using namespace std;

int main() {
    string title;
    int year = 0;
    cin >> title;    // reads only the first word of the title
    cin >> year;     // then meets the second word, fails, and year stays 0
    cout << title << " (" << year << ")\n";
    return 0;
}
