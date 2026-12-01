#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;   // the biggest token number is already read

    // yahan likho: for each a from 2 to n, add its proper divisors (1, then d and a / d for each d with d * d <= a) into sa; let b = sa; if a < b <= n, add the proper divisors of b the same way, and if that sum is a, print a and b; if no pair was printed, print NONE

    return 0;
}
