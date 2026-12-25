import sys
from collections import defaultdict


def build_register(records):
    register = defaultdict(list)
    for room, name in records:
        register[room].append(name)
    return register


def people_in(register, room):
    return sorted(register.get(room, []))


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    records = [(int(data[2 + 2 * i]), data[3 + 2 * i]) for i in range(n)]
    register = build_register(records)
    for word in data[2 + 2 * n:2 + 2 * n + q]:
        print(" ".join(people_in(register, int(word))) or "empty")
    print("rooms:", len(register))


main()
