import sys
from collections import OrderedDict


def main():
    data = sys.stdin.read().split("\n")
    cap, life, q = map(int, data[0].split())
    server = {}
    store = OrderedDict()
    clock = calls = 0
    out = []
    for line in data[1:q + 1]:
        p = line.split()
        if p[0] == "t":
            clock += int(p[1])
            continue
        key = (p[1], p[2])
        if p[0] == "s":
            server[key] = int(p[3])
            continue
        if key in store and clock - store[key][1] < life:
            store.move_to_end(key)
            answer = store[key][0]
        else:
            store.pop(key, None)
            calls += 1
            answer = server.get(key, -1)
            if answer != -1:
                if len(store) == cap:
                    store.popitem(last=False)
                store[key] = (answer, clock)
        out.append(f"{answer} {calls}")
    out.append(str(calls))
    print("\n".join(out))


main()
