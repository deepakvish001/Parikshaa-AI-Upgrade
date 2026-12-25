import sys


def main():
    data = sys.stdin.read().split("\n")
    k, cap, q = map(int, data[0].split())
    queues = [[] for _ in range(k)]
    given = 0
    out = []
    for line in data[1:q + 1]:
        parts = line.split()
        if parts[0] == "x":
            continue
        line_of = queues[int(parts[1]) - 1]
        if parts[0] == "b":
            if len(line_of) >= cap:
                out.append(-1)
            else:
                given += 1
                line_of.append((100 + given, int(parts[2])))
                out.append(100 + given)
        elif parts[0] == "s":
            out.append(line_of.pop(0)[0] if line_of else -1)
        else:
            out.append(sum(w for _, w in line_of))
    out.append(given)
    print("\n".join(map(str, out)))


main()
