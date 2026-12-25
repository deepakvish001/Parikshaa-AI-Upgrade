import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    at = n + 1

    def chain(x):
        out = [x]
        while out[-1] != 1:
            out.append(parent[out[-1]])
        return out

    for _ in range(q):
        k = int(data[at])
        poles = set(int(x) for x in data[at + 1:at + 1 + k])
        at += k + 1
        found = False
        for a in poles:
            for b in poles:
                up, down = chain(a), chain(b)
                shared = set(up) & set(down)
                route = set(up) ^ set(down)
                route.add(max(shared))
                if poles <= route:
                    found = True
        print("YES" if found else "NO")


main()
