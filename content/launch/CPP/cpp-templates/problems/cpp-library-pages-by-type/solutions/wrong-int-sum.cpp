#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

template <class T>
struct Pages {
    static long long total(const T& x) { return x; }
    static string label() { return "num"; }
};

template <>
struct Pages<string> {
    static long long total(const string& x) { return x.size(); }
    static string label() { return "title"; }
};

template <class U>
struct Pages<U*> {
    static long long total(U* const& x) { return x ? Pages<U>::total(*x) : 0; }
    static string label() { return "ptr(" + Pages<U>::label() + ")"; }
};

template <class U>
struct Pages<vector<U>> {
    static long long total(const vector<U>& x) {
        unsigned int sum = 0;
        for (const U& item : x) sum += Pages<U>::total(item);
        return sum;
    }
    static string label() { return "shelf(" + Pages<U>::label() + ")"; }
};

template <class A, class B>
struct Pages<pair<A, B>> {
    static long long total(const pair<A, B>& x) { return Pages<A>::total(x.first) + Pages<B>::total(x.second); }
    static string label() { return "pair(" + Pages<A>::label() + "," + Pages<B>::label() + ")"; }
};

template <class T>
void show(const T& x) {
    cout << Pages<T>::label() << ' ' << Pages<T>::total(x) << '\n';
}

vector<int> readNumbers(int k) {
    vector<int> v(k);
    for (int& x : v) cin >> x;
    return v;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int op;
        cin >> op;
        if (op == 1) {
            int x;
            cin >> x;
            show(x);
        } else if (op == 2) {
            string s;
            cin >> s;
            show(s);
        } else if (op == 3) {
            int k;
            cin >> k;
            show(readNumbers(k));
        } else if (op == 4) {
            int k;
            cin >> k;
            vector<int> store = readNumbers(k);
            vector<int*> shelf;
            for (int& x : store) shelf.push_back(x < 0 ? nullptr : &x);
            show(shelf);
        } else if (op == 5) {
            int r;
            cin >> r;
            vector<vector<string>> shelves(r);
            for (auto& row : shelves) {
                int k;
                cin >> k;
                row.resize(k);
                for (string& s : row) cin >> s;
            }
            show(shelves);
        } else if (op == 6) {
            int k;
            cin >> k;
            vector<int> v = readNumbers(k);
            string s;
            cin >> s;
            pair<vector<int>, string*> both(v, s == "-" ? nullptr : &s);
            show(both);
        } else if (op == 7) {
            int k;
            cin >> k;
            vector<pair<string, int>> v(k);
            for (auto& p : v) cin >> p.first >> p.second;
            show(v);
        } else {
            int k;
            cin >> k;
            vector<int> v = readNumbers(k < 0 ? 0 : k);
            vector<int>* where = k < 0 ? nullptr : &v;
            show(where);
        }
    }
    return 0;
}
