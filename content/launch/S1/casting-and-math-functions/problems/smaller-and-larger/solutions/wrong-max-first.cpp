#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << max(a, b) << " " << min(a, b) << "\n";     // right numbers, wrong order: the larger comes first
    return 0;
}
