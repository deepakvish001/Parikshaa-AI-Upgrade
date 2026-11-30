#include <bits/stdc++.h>
using namespace std;

int main() {
    int n = 6;
    vector<long long> sq(n);
    for (int i = 0; i < n; i++) sq[i] = 1LL * (i + 1) * (i + 1);   // box i holds (i + 1) squared
    for (int i = 0; i < n; i++) cout << "sq[" << i << "] = " << sq[i] << '\n';
    return 0;
}
