import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    q = next(data)
    lines = [None]
    ends = [0]
    for _ in range(q):
        t, v = next(data), next(data)
        if t == 1:
            lines.append((ends[v], next(data)))
            ends.append(len(lines) - 1)
        elif t == 2:
            at = ends[v]
            for _ in range(next(data)):
                at = lines[at][0]
            ends.append(at)
        else:
            i, j, k = next(data), next(data), next(data)
            all_lines = []
            at = ends[v]
            while at:
                all_lines.append(lines[at][1])
                at = lines[at][0]
            all_lines.reverse()
            print(sorted(all_lines[i - 1:j])[k - 1])


main()
