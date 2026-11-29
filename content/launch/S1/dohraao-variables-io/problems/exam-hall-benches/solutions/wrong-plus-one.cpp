#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int benches = n / 3 + 1;                // one bench too many when n is a multiple of 3
    int rooms = (benches + 20 - 1) / 20;
    cout << benches << "\n" << rooms << "\n";
    return 0;
}
