#include <iostream>
using namespace std;

int main() {
    int length, width;
    cin >> length >> width;   // the plot's length and width are already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    cout << "DEBUG length=" << length << " width=" << width << "\n";
    cout << "Plot: " << length << " by " << width << "\n";

    return 0;
}
