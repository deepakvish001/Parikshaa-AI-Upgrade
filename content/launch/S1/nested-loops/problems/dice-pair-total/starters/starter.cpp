#include <iostream>
using namespace std;

int main() {
    int a, b, s;
    cin >> a >> b >> s;   // the 2 dice and the target total are already read

    // yahan likho: count the pairs with 2 loops: x from 1 to a (the first die) and, for each x, y from 1 to b (the second die); add 1 when x + y == s; print the count

    return 0;
}
