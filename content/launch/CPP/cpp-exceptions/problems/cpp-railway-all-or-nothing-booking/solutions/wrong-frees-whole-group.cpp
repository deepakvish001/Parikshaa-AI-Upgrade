#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

class Printer {
    int calls = 0, jamAt = 0, total = 0;

public:
    void start(int jam) {
        calls = 0;
        jamAt = jam;
    }
    void print(int) {
        if (++calls == jamAt) throw runtime_error("jam");
        total++;
    }
    int printed() const { return total; }
};

class Chart {
    string chart;
    int taken = 0;

public:
    Chart(int n) : chart(n, '.') {}
    const string& seats() const { return chart; }
    int sold() const { return taken; }

    void book(const vector<int>& list, const string& names, Printer& printer) {
        try {
            for (size_t i = 0; i < list.size(); i++) {
                int s = list[i];
                char& c = chart.at(s - 1);
                if (c != '.') throw logic_error("taken");
                c = names[i];
                printer.print(s);
            }
        } catch (...) {
            for (int s : list)
                if (s >= 1 && s <= (int)chart.size()) chart[s - 1] = '.';
            taken = 0;
            for (char c : chart) taken += c != '.';
            throw;
        }
        taken += list.size();
    }

    void cancel(const vector<int>& list, Printer& printer) {
        string next = chart;
        int count = taken;
        for (int s : list) {
            char& c = next.at(s - 1);
            if (c == '.') throw logic_error("free");
            c = '.';
            count--;
            printer.print(s);
        }
        chart.swap(next);
        taken = count;
    }
};

int main() {
    int n, q;
    cin >> n >> q;
    Chart chart(n);
    Printer printer;
    while (q--) {
        char op;
        int k, jam;
        cin >> op >> k >> jam;
        vector<int> list(k);
        for (int& s : list) cin >> s;
        string names;
        if (op == 'B') cin >> names;
        printer.start(jam);
        try {
            if (op == 'B') chart.book(list, names, printer);
            else chart.cancel(list, printer);
            cout << "ok";
        } catch (const out_of_range&) {
            cout << "bad seat";
        } catch (const logic_error&) {
            cout << "clash";
        } catch (const runtime_error&) {
            cout << "jam";
        }
        cout << ' ' << chart.seats() << ' ' << chart.sold() << ' ' << printer.printed() << '\n';
    }
    return 0;
}
