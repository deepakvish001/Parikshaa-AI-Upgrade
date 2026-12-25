import sys


def main():
    data = sys.stdin.read().split()
    waiting = {}
    delivered = set()
    out = []
    for i in range(int(data[0])):
        kind = data[1 + 3 * i]
        key = (data[2 + 3 * i].lower(), int(data[3 + 3 * i]))
        if kind == "1":
            waiting[key] = waiting.get(key, 0) + 1
            out.append(str(waiting[key]))
        elif kind == "2":
            out.append(str(waiting.get(key, 0)))
        else:
            got = waiting.pop(key, 0)
            if got:
                delivered.add(key)
            out.append(str(got))
    out.append(f"{len(waiting)} {len(delivered)}")
    print("\n".join(out))


main()
