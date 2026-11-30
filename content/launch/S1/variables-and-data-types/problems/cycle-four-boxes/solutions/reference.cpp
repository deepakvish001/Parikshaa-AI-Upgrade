#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int shelf1, shelf2, shelf3, shelf4;
    cin >> shelf1 >> shelf2 >> shelf3 >> shelf4;   // viz: read
    int temp = shelf4;    // viz: save
    shelf4 = shelf3;      // viz: move4
    shelf3 = shelf2;
    shelf2 = shelf1;      // viz: move2
    shelf1 = temp;        // viz: back
    cout << shelf1 << " " << shelf2 << " " << shelf3 << " " << shelf4 << "\n";   // viz: print
    return 0;
}
