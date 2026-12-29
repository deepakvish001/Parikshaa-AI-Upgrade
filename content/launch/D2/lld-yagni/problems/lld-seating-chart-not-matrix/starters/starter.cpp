#include <bits/stdc++.h>
using namespace std;

template <typename T>
class Matrix {
    vector<vector<T>> cells;

public:
    Matrix(int rows, int cols, const T& empty) : cells(rows, vector<T>(cols, empty)) {}
    int rows() const { return (int)cells.size(); }
    int cols() const { return (int)cells[0].size(); }
    const T& get(int r, int c) const { return cells[r][c]; }
    void put(int r, int c, const T& value) { cells[r][c] = value; }
    void fill(const T& value) {
        for (auto& row : cells) row.assign(row.size(), value);
    }

    void swapRows(int a, int b) { cells[a].swap(cells[b]); }
    Matrix<T> transposed() const {
        Matrix<T> turned(cols(), rows(), T());
        for (int r = 0; r < rows(); r++)
            for (int c = 0; c < cols(); c++) turned.put(c, r, get(r, c));
        return turned;
    }
};

class SeatingChart {
    // TODO: one seat for each person, and halls of a million rows
    Matrix<string> seats;

public:
    SeatingChart(int rows, int places) : seats(rows, places, "") {}

    string seat(const string& name, int row, int place) {
        if (row > seats.rows() || place > seats.cols()) return "outside";
        const string& there = seats.get(row - 1, place - 1);
        if (!there.empty() && there != name) return "taken";
        seats.put(row - 1, place - 1, name);
        return "ok";
    }

    string placeOf(const string& name) const {
        for (int r = 0; r < seats.rows(); r++)
            for (int c = 0; c < seats.cols(); c++)
                if (seats.get(r, c) == name) return to_string(r + 1) + "-" + to_string(c + 1);
        return "none";
    }

    bool leave(const string& name) {
        for (int r = 0; r < seats.rows(); r++)
            for (int c = 0; c < seats.cols(); c++)
                if (seats.get(r, c) == name) {
                    seats.put(r, c, "");
                    return true;
                }
        return false;
    }

    vector<string> row(int row) const {
        vector<string> names;
        if (row > seats.rows()) return names;
        for (int c = 0; c < seats.cols(); c++)
            if (!seats.get(row - 1, c).empty()) names.push_back(seats.get(row - 1, c));
        return names;
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<SeatingChart>> halls;
    while (q--) {
        string command, id, name;
        int a, b;
        cin >> command >> id;
        if (command == "hall") { cin >> a >> b; halls[id] = make_shared<SeatingChart>(a, b); }
        else if (command == "seat") { cin >> name >> a >> b; cout << halls[id]->seat(name, a, b) << "\n"; }
        else if (command == "where") { cin >> name; cout << halls[id]->placeOf(name) << "\n"; }
        else if (command == "leave") { cin >> name; cout << (halls[id]->leave(name) ? "yes" : "no") << "\n"; }
        else {
            cin >> a;
            vector<string> names = halls[id]->row(a);
            for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
            cout << (names.empty() ? "-\n" : "\n");
            names.clear();
        }
    }
}
