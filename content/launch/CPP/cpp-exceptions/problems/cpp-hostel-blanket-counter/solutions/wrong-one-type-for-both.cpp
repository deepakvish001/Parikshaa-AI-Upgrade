#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

int giveBlankets(int stock, int ask) {
    if (ask <= 0) throw invalid_argument("count must be positive");
    if (ask > stock) throw invalid_argument("only " + to_string(stock) + " left");
    return stock - ask;
}

string serve(int& stock, int ask) {
    try {
        stock = giveBlankets(stock, ask);
        return "left " + to_string(stock);
    } catch (const exception& e) {
        return string("refused: ") + e.what();
    }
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
