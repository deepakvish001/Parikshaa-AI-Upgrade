import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    i = 1
    guests = []
    out = []
    for _ in range(q):
        cmd = data[i]
        i += 1
        if cmd == "count":
            out.append(str(len(guests)))
            continue
        arg = data[i]
        i += 1
        if cmd == "add":
            guests.append(arg)
        elif cmd == "remove":
            if arg in guests:
                guests.remove(arg)
                out.append("yes")
            else:
                out.append("no")
        else:
            k = int(arg)
            out.append(guests[k - 1] if k <= len(guests) else "none")
    out.append("list")
    out.extend(guests)
    print("\n".join(out))


main()
