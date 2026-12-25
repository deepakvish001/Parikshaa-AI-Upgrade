import sys


def add_hours(register, team, extra):
    result = []
    for record in register:
        name, group, hours = record
        if group == team:
            result.append((name, group, hours + extra))
        else:
            result.append(record)
    return result


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    register = []
    for i in range(n):
        name, team, hours = lines[1 + i].split()
        register.append((name, team, int(hours)))
    for j in range(q):
        team, extra = lines[1 + n + j].split()
        new = add_hours(register, team, int(extra))
        if any(type(r) is not tuple for r in new):
            print("not a tuple")
            return
        changed = sum(1 for a, b in zip(register, new) if a != b)
        print(sum(r[2] for r in register), sum(r[2] for r in new), changed)
        register = new
    for name, team, hours in register:
        print(name, team, hours)


main()
