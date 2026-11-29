#include <iostream>
using namespace std;

int main() {
    int shelf1, shelf2, shelf3, shelf4;
    cin >> shelf1 >> shelf2 >> shelf3 >> shelf4;
    int temp = shelf4;
    shelf2 = shelf1;   // shelf2's old value is gone before shelf3 copies it
    shelf3 = shelf2;
    shelf4 = shelf3;
    shelf1 = temp;
    cout << shelf1 << " " << shelf2 << " " << shelf3 << " " << shelf4 << "\n";
    return 0;
}
