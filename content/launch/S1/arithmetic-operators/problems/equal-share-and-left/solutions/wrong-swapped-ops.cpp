#include <iostream>
using namespace std;

int main() {
    int s, k;
    cin >> s >> k;
    int share = s % k;   // / and % are swapped
    int left = s / k;
    cout << share << " " << left << "\n";
    return 0;
}
