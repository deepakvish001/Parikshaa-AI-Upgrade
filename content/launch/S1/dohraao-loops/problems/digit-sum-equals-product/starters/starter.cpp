#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;   // n is already read

    // yahan likho: for every x from 1 to n, walk the digits of a copy m = x with % 10 and / 10; add each digit to a sum that starts at 0 and multiply it into a product that starts at 1 (a digit 0 makes the product 0); count x when the sum equals the product, and print the count

    return 0;
}
