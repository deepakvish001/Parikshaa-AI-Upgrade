#include <iostream>
using namespace std;

int main() {
    int bench1, bench2;
    cin >> bench1 >> bench2;
    bench1 = bench2;   // the old bench1 is lost here
    bench2 = bench1;   // so bench2 just copies its own number back
    cout << bench1 << " " << bench2 << "\n";
    return 0;
}
