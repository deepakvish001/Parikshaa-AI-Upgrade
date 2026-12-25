import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    builders = []
    props = []
    out = []
    for _ in range(int(data[0])):
        op = data[pos]
        if op == "B":
            builders.append((data[pos + 1], 10, ()))
            pos += 2
        elif op == "V":
            b = int(data[pos + 1]) - 1
            name, price, tags = builders[b]
            builders[b] = (name, int(data[pos + 2]), tags)
            pos += 3
        elif op == "T":
            b = int(data[pos + 1]) - 1
            name, price, tags = builders[b]
            builders[b] = (name, price, tags + (data[pos + 2],))
            pos += 3
        elif op == "X":
            props.append(builders[int(data[pos + 1]) - 1])
            pos += 2
        elif op == "W":
            name, price, tags = props[int(data[pos + 1]) - 1]
            props.append((name, price, tags + (data[pos + 2],)))
            pos += 3
        else:
            j = int(data[pos + 1])
            name, price, tags = props[j - 1]
            out.append("%d:%s:%d:%s" % (j, name, price, ",".join(tags) if tags else "-"))
            pos += 2
    print("\n".join(out))


main()
