#include <iostream>
using namespace std;

int main() {
    int L, g;
    cin >> L >> g;
    int posts = 0;
    // pos < L by habit: the loop stops before the last position, so the post at L is never counted
    for (int pos = 0; pos < L; pos += g) {
        posts++;
    }
    cout << posts << "\n";
    return 0;
}
