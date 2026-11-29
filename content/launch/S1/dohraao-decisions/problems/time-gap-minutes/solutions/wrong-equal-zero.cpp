#include <iostream>
using namespace std;

int main() {
    int h1, m1, h2, m2;
    cin >> h1 >> m1 >> h2 >> m2;
    int start = h1 * 60 + m1;
    int end = h2 * 60 + m2;
    if (end < start) {          // < instead of <=: equal times stay on the same day and give 0
        end = end + 1440;
    }
    cout << end - start << "\n";
    return 0;
}
