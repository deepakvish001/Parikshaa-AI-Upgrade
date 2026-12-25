#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Gear {
    string name;

public:
    Gear(const string& name, bool broken) : name(name) {
        if (broken) {
            cout << name << " broke\n";
            throw runtime_error(name);
        }
        cout << "set " << name << '\n';
    }
    Gear(const Gear&) = delete;
    Gear& operator=(const Gear&) = delete;
    ~Gear() { cout << "strike " << name << '\n'; }
};

class FilmSet {
    Gear* light;
    Gear* camera;
    Gear* actor;

public:
    FilmSet(const string& l, const string& c, const string& a, int fail)
    {
        light = new Gear(l, fail == 1);
        camera = new Gear(c, fail == 2);
        actor = new Gear(a, fail == 3);
        if (fail == 4) {
            cout << "check failed\n";
            throw runtime_error("check");
        }
        cout << "ready\n";
    }
    ~FilmSet() {
        cout << "wrap\n";
        delete actor;
        delete camera;
        delete light;
    }
};

int main() {
    int t;
    cin >> t;
    for (int i = 1; i <= t; i++) {
        string light, camera, actor;
        int fail;
        cin >> light >> camera >> actor >> fail;
        cout << "take " << i << '\n';
        try {
            FilmSet set(light, camera, actor, fail);
            cout << "action\n";
            if (fail == 5) throw runtime_error("rain");
            cout << "cut\n";
        } catch (const runtime_error& e) {
            cout << "stop " << e.what() << '\n';
        }
    }
    return 0;
}
