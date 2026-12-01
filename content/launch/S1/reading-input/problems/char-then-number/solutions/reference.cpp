#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    char section;
    int roll;
    cin >> section;                                              // viz: read-section
    cin >> roll;                                                 // viz: read-roll
    cout << "Section " << section << ", roll " << roll << "\n";   // viz: print
    return 0;
}
