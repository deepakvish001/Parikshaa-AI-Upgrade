#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    char c;
    cin >> c;                                                       // viz: read
    string word;
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') { // viz: check
        word = "VOWEL";                                             // viz: vowel
    } else {
        word = "CONSONANT";
    }
    cout << word << "\n";                                           // viz: print
    return 0;
}
