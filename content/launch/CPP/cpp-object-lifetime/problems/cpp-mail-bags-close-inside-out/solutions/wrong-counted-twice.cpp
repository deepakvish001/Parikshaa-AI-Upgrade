#include <iostream>
#include <string>
using namespace std;

class Bag {
    static int openBags;
    string name;
    Bag* parent;
    int depth;
    long long letters = 0;
    long long grams = 0;

public:
    Bag(const string& name, Bag* parent) : name(name), parent(parent), depth(parent ? parent->depth + 1 : 0) {
        ++openBags;
        cout << "+ " << name << ' ' << depth << '\n';
    }
    void put(long long w) {
        letters++;
        grams += w;
        if (parent) {
            parent->letters++;
            parent->grams += w;
        }
    }
    Bag(const Bag&) = delete;
    Bag& operator=(const Bag&) = delete;
    ~Bag() {
        --openBags;
        cout << "- " << name << ' ' << letters << ' ' << grams << ' ' << openBags << '\n';
        if (parent) {
            parent->letters += letters;
            parent->grams += grams;
        }
    }
};
int Bag::openBags = 0;

struct Alarm {};
int left_ = 0;
int depthNow = 0;

void inside(Bag& bag) {
    while (left_ > 0) {
        left_--;
        string c, name;
        cin >> c;
        if (c == "put") {
            long long w;
            cin >> w;
            bag.put(w);
        } else if (c == "close") {
            depthNow--;
            return;
        } else if (c == "alarm") {
            throw Alarm();
        } else if (c == "open") {
            cin >> name;
            depthNow++;
            Bag child(name, &bag);
            inside(child);
        } else {
            cin >> name;
            int before = depthNow;
            try {
                depthNow++;
                Bag child(name, &bag);
                inside(child);
            } catch (const Alarm&) {
                while (depthNow > before && left_ > 0) {
                    left_--;
                    string s, skipped;
                    cin >> s;
                    if (s == "open" || s == "safe") {
                        cin >> skipped;
                        depthNow++;
                    } else if (s == "put") {
                        cin >> skipped;
                    } else if (s == "close") {
                        depthNow--;
                    }
                }
                depthNow = before;
            }
        }
    }
}

int main() {
    cin >> left_;
    Bag office("office", nullptr);
    try {
        inside(office);
    } catch (const Alarm&) {
    }
    return 0;
}
