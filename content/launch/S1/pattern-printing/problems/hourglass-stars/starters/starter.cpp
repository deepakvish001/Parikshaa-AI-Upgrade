#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;   // the size of the sand timer is already read

    // yahan likho: top half, i from 1 to n: i - 1 spaces and 2(n - i) + 1 stars; bottom half, i from 2 to n: n - i spaces and 2i - 1 stars

    return 0;
}
