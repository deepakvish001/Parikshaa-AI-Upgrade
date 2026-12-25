#include <iostream>
#include <sstream>
#include <string>
using namespace std;

struct Entry {
    string train;
    string station;
    int count;
    int total;
};

// Write the function here.
Entry parseLine(const string& line) {
    stringstream ss(line);
    Entry e{"", "", 0, 0};
    getline(ss, e.train, ',');
    getline(ss, e.station, ',');
    string tok;
    while (getline(ss, tok, ' ')) {
        e.count++;
        if (!tok.empty()) e.total += stoi(tok);
    }
    return e;
}

int main() {
    string line;
    getline(cin, line);
    int n = stoi(line), all = 0;
    for (int i = 0; i < n; i++) {
        getline(cin, line);
        Entry e = parseLine(line);
        all += e.total;
        cout << e.train << '|' << e.station << '|' << e.count << '|' << e.total << '\n';
    }
    cout << "all " << all << '\n';
    return 0;
}
