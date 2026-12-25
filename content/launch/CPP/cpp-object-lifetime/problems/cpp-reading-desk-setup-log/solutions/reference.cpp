#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Part {
    string label;

public:
    Part(const string& label) : label(label) { cout << "in " << label << '\n'; }
    ~Part() { cout << "out " << label << '\n'; }
};

class ReadingDesk {
    string id;
    Part chair;
    Part lamp;
    Part stand;

public:
    ReadingDesk(const string& id) : id(id), chair(id + ".chair"), lamp(id + ".lamp"), stand(id + ".stand") {
        cout << "open " << id << '\n';
    }
    ~ReadingDesk() { cout << "close " << id << '\n'; }
};

void setOut(const vector<string>& ids, size_t i) {
    if (i == ids.size()) return;
    ReadingDesk desk(ids[i]);
    setOut(ids, i + 1);
}

int main() {
    int b;
    cin >> b;
    while (b--) {
        int k;
        cin >> k;
        vector<string> ids(k);
        for (auto& s : ids) cin >> s;
        setOut(ids, 0);
        cout << "---\n";
    }
    return 0;
}
