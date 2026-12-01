#include <iostream>
using namespace std;

int main() {
    int d, m, y;
    cin >> d >> m >> y;   // day, month and year are already read

    // yahan likho: use a switch with grouped cases for the days in month m (leap rule for February),
    // then move to the next day, rolling over the month and the year when needed; print it as "d m y"

    return 0;
}
