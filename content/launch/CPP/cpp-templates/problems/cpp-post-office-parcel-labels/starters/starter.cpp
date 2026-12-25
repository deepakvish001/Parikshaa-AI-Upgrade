#include <cctype>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Write the class template Parcel here, and its specialisations for bool and string.
template <class T>
struct Parcel {
    static string label(const T& v) { return ""; }
    static long long fee(const T& v) { return 0; }
};

template <class T>
void handle(const string& cmd) {
    if (cmd == "ONE") {
        T v{};
        cin >> v;
        cout << Parcel<T>::label(v) << ' ' << Parcel<T>::fee(v) << '\n';
        return;
    }
    int k;
    cin >> k;
    long long total = 0;
    for (int i = 0; i < k; i++) {
        T v{};
        cin >> v;
        total += Parcel<T>::fee(v);
    }
    cout << "BAG " << total << '\n';
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        string cmd;
        char t;
        cin >> cmd >> t;
        if (t == 'i') handle<int>(cmd);
        else if (t == 'l') handle<long long>(cmd);
        else if (t == 'b') handle<bool>(cmd);
        else handle<string>(cmd);
    }
    return 0;
}
