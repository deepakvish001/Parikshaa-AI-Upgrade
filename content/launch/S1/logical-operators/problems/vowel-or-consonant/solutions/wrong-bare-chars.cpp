#include <iostream>
using namespace std;

int main() {
    char c;
    cin >> c;
    if (c == 'a' || 'e' || 'i' || 'o' || 'u') {   // a bare 'e' is a non-zero number, so this is always true
        cout << "VOWEL\n";
    } else {
        cout << "CONSONANT\n";
    }
    return 0;
}
