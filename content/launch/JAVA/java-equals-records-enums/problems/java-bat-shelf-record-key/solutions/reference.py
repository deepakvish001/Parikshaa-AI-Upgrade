import sys


def main():
    data = sys.stdin.read().split("\n")
    shelf = {}
    out = []
    for line in data[1:1 + int(data[0])]:
        p = line.split()
        key = (p[1], int(p[2]))
        if p[0] == "1":
            shelf[key] = shelf.get(key, 0) + int(p[3])
            out.append(str(shelf[key]))
        elif p[0] == "2":
            if shelf.get(key, 0) > 0:
                shelf[key] -= 1
                out.append("sold")
            else:
                out.append("no BatKey[brand=%s, size=%d]" % key)
        else:
            out.append(str(shelf.get(key, 0)))
    out.append(str(sum(1 for v in shelf.values() if v > 0)))
    print("\n".join(out))


main()
