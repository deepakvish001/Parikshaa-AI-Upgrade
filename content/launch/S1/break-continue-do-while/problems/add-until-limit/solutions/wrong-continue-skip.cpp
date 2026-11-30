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
        if (total + x > L) {
            continue;             // skips this video but goes on, so a later smaller video is still added
        }
        total += x;
        count++;
    }
    cout << count << " " << total << "\n";
    return 0;
}
