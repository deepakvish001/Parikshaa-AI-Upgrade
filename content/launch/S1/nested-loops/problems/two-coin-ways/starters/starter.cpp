#include <iostream>
using namespace std;

int main() {
    int a, x, y;
    cin >> a >> x >> y;   // the money and the 2 prices are already read

    // yahan likho: count the ways with one loop: p kulfis from 0 while p * x <= a; the rest, a - p * x, must be a multiple of y (then q = (a - p * x) / y plates of gol gappe); print the count

    return 0;
}
