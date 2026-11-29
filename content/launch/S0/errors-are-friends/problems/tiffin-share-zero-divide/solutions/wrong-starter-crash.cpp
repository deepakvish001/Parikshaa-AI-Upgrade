#include <iostream>
using namespace std;

int main() {
    int total, people, absent;
    cin >> total >> people >> absent;
    int share = total / absent;   // divides by the absent members: crashes when absent is 0
    cout << share << "\n";
    return 0;
}
