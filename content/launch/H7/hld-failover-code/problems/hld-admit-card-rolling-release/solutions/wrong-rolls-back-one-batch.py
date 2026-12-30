import json


def release(fleet, servers, size, extra, least):
    rows = fleet.measure(servers)
    r = sum(row[1] for row in rows)
    e = sum(row[2] for row in rows)
    tried = []

    def roll_back():
        for server in reversed(tried[(len(tried) - 1) // size * size:]):
            fleet.install(server, "old")
        return "rolled back"

    def gate_open():
        rows = fleet.measure(tried)
        R = sum(row[1] for row in rows)
        E = sum(row[2] for row in rows)
        if not all(row[0] for row in rows) or R < least:
            return False
        return E * r * 100 <= (e * 100 + extra * r) * R

    for first in range(0, len(servers), size):
        for server in servers[first:first + size]:
            tried.append(server)
            if not fleet.install(server, "new"):
                return roll_back()
        if not gate_open():
            return roll_back()
    return "released"


# ---- The program around your function. ----
class Fleet:
    def __init__(self, case):
        self.case, self.log, self.calls = case, [], 0

    def install(self, server, version):
        if version == "old":
            self.log.append("-" + server)
            return True
        works = int(server[1:]) not in self.case["fails"]
        self.log.append(("+" if works else "!") + server)
        return works

    def measure(self, names):
        names = list(names)
        self.log.append("?" + str(len(names)))
        runs = self.case["runs"]
        run = runs[min(self.calls, len(runs) - 1)]
        self.calls += 1
        rows = [run[int(name[1:]) - 1] for name in names]
        return [(row[0] == 1, row[1], row[2]) for row in rows]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        fleet = Fleet(case)
        servers = [f"s{k + 1}" for k in range(case["servers"])]
        result = release(fleet, servers, case["size"], case["extra"], case["least"])
        print(*fleet.log, "=", result)


main()
