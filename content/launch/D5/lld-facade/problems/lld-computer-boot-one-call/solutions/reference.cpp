#include <bits/stdc++.h>
using namespace std;

class Power {
    string pc;

public:
    bool works = true;
    explicit Power(string pc) : pc(move(pc)) {}
    bool turnOn() {
        cout << pc << " power on\n";
        return works;
    }
    void turnOff() { cout << pc << " power off\n"; }
};

class Memory {
    string pc;

public:
    int good = 512;
    explicit Memory(string pc) : pc(move(pc)) {}
    int check() {
        cout << pc << " memory check\n";
        return good;
    }
};

class Disk {
    string pc;

public:
    string sectors[2];
    explicit Disk(string pc) : pc(move(pc)) {}
    string read(int sector) {
        cout << pc << " disk read " << sector << "\n";
        return sectors[sector];
    }
};

class Cpu {
    string pc;

public:
    bool works = true;
    explicit Cpu(string pc) : pc(move(pc)) {}
    bool run(const string& system, int mb) {
        cout << pc << " cpu run " << system << " " << mb << "\n";
        return works;
    }
    void halt() { cout << pc << " cpu halt\n"; }
};

class Computer {
    Power& power;
    Memory& memory;
    Disk& disk;
    Cpu& cpu;
    int need;
    bool running = false;

    string startParts() {
        int mb = memory.check();
        if (mb < need) return "no-memory";
        string system = disk.read(0);
        if (system.empty()) system = disk.read(1);
        if (system.empty()) return "no-disk";
        return cpu.run(system, mb) ? "ready" : "no-run";
    }

public:
    Computer(Power& power, Memory& memory, Disk& disk, Cpu& cpu, int need)
        : power(power), memory(memory), disk(disk), cpu(cpu), need(need) {}
    string boot() {
        if (running) return "already";
        if (!power.turnOn()) return "no-power";
        string word = startParts();
        running = word == "ready";
        if (!running) power.turnOff();
        return word;
    }
    bool shutDown() {
        if (!running) return false;
        running = false;
        cpu.halt();
        power.turnOff();
        return true;
    }
};

// ---- The program around your classes. ----
struct Desk {
    Power power;
    Memory memory;
    Disk disk;
    Cpu cpu;
    Computer computer;
    Desk(const string& name, int need)
        : power(name), memory(name), disk(name), cpu(name), computer(power, memory, disk, cpu, need) {}
};

int main() {
    int q, number;
    cin >> q;
    map<string, unique_ptr<Desk>> desks;
    Desk* at = nullptr;
    while (q--) {
        string command, word;
        cin >> command;
        if (command == "pc") {
            cin >> word >> number;
            desks[word] = make_unique<Desk>(word, number);
            at = desks[word].get();
        } else if (command == "use") {
            cin >> word;
            at = desks[word].get();
        } else if (command == "power") {
            cin >> at->power.works;
        } else if (command == "cpu") {
            cin >> at->cpu.works;
        } else if (command == "memory") {
            cin >> at->memory.good;
        } else if (command == "disk") {
            cin >> number >> at->disk.sectors[number];
        } else if (command == "wipe") {
            cin >> number;
            at->disk.sectors[number].clear();
        } else {
            if (command == "boot") word = at->computer.boot();
            else word = at->computer.shutDown() ? "off" : "refused";
            cout << word << "\n";
        }
    }
}
