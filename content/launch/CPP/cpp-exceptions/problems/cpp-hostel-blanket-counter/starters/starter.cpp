#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

int giveBlankets(int stock, int ask) {
    // TODO: your code here
    return stock;
}

string serve(int& stock, int ask) {
    // TODO: your code here
    return "";
}

int main() {
    int stock, q;
    cin >> stock >> q;
    while (q--) {
        int kind, ask;
        cin >> kind >> ask;
        if (kind == 1) {
            cout << serve(stock, ask) << '\n';
            continue;
        }
        try {
            int left = giveBlankets(stock, ask);
            cout << "ok " << left << '\n';
        } catch (const invalid_argument& e) {
            cout << "invalid: " << e.what() << '\n';
        } catch (const out_of_range& e) {
            cout << "range: " << e.what() << '\n';
        } catch (...) {
            cout << "some other exception\n";
        }
    }
}
