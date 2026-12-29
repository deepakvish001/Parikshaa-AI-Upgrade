class Power:
    def __init__(self, pc):
        self.pc, self.works = pc, True

    def turn_on(self):
        print(self.pc, "power on")
        return self.works

    def turn_off(self):
        print(self.pc, "power off")


class Memory:
    def __init__(self, pc):
        self.pc, self.good = pc, 512

    def check(self):
        print(self.pc, "memory check")
        return self.good


class Disk:
    def __init__(self, pc):
        self.pc, self.sectors = pc, ["", ""]

    def read(self, sector):
        print(self.pc, "disk read", sector)
        return self.sectors[sector]


class Cpu:
    def __init__(self, pc):
        self.pc, self.works = pc, True

    def run(self, system, mb):
        print(self.pc, "cpu run", system, mb)
        return self.works

    def halt(self):
        print(self.pc, "cpu halt")


class Computer:
    def __init__(self, power, memory, disk, cpu, need):
        pass  # TODO

    def boot(self):
        return ""

    def shut_down(self):
        return False


# ---- The program around your classes. ----
def main():
    computers = {}
    for _ in range(int(input())):
        command, *rest = input().split()
        if command == "pc":
            name = rest[0]
            parts = Power(name), Memory(name), Disk(name), Cpu(name)
            computers[name] = (*parts, Computer(*parts, int(rest[1])))
        if command in ("pc", "use"):
            power, memory, disk, cpu, computer = computers[rest[0]]
        elif command == "power":
            power.works = rest[0] == "1"
        elif command == "cpu":
            cpu.works = rest[0] == "1"
        elif command == "memory":
            memory.good = int(rest[0])
        elif command == "disk":
            disk.sectors[int(rest[0])] = rest[1]
        elif command == "wipe":
            disk.sectors[int(rest[0])] = ""
        elif command == "boot":
            print(computer.boot())
        else:
            print("off" if computer.shut_down() else "refused")


main()
