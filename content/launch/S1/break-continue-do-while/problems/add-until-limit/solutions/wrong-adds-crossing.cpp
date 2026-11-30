#include <iostream>
using namespace std;

int main() {
    long long L;
    int n;
    cin >> L >> n;
    int count = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        total += x;               // adds first ...
        count++;
        if (total > L) {          // ... and checks after: the video that crosses L is already counted
            break;
        }
    }
    cout << count << " " << total << "\n";
    return 0;
}
