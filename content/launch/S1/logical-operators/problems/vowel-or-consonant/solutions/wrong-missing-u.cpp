#include <iostream>
using namespace std;

int main() {
    char c;
    cin >> c;
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o') {   // the fifth vowel, 'u', is missing
        cout << "VOWEL\n";
    } else {
        cout << "CONSONANT\n";
    }
    return 0;
}
