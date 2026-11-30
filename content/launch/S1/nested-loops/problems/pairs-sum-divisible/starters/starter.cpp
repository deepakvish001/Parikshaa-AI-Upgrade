#include <iostream>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;   // the boxes and the children are already read

    // yahan likho: set a counter to 0 once; for each box i from 1 to n, run an inner loop over j from i + 1 to n and add 1 when (i + j) % k == 0; print the counter after both loops

    return 0;
}
