#include <cctype>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

template <class T>
struct Parcel {
    static long long fee(const T& v) {
        long long d = 0;
        for (T x = v; x != 0; x /= 10) d++;
        return d;
    }
    static string label(const T& v) {
        return "NUMBER " + to_string(v) + " " + to_string(fee(v));
    }
};

template <>
struct Parcel<bool> {
    static long long fee(const bool& v) { return v ? 25 : 5; }
    static string label(const bool& v) { return v ? "EXPRESS" : "ORDINARY"; }
};

template <>
struct Parcel<string> {
    static long long fee(const string& v) { return 2 * static_cast<long long>(v.size()); }
    static string label(const string& v) {
        string up = v;
        for (char& c : up) c = static_cast<char>(toupper(static_cast<unsigned char>(c)));
        return "NAME " + up + " " + to_string(v.size());
    }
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
