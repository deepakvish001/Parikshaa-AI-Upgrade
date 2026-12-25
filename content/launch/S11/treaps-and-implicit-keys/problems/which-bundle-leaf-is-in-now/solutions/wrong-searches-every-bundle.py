import sys


def bundle_places(n, ops):
    bundles = [list(range(1, n + 1))]


    def locate(x):
        for bundle in bundles:
            for i in range(len(bundle)):
                if bundle[i] == x:
                    return bundle, i


    answers = []
    for op in ops:
        mine, at = locate(op[1])
        if op[0] == 1:
            if at > 0:
                bundles.append(mine[at:])
                del mine[at:]
        elif op[0] == 2:
            other = locate(op[2])[0]
            if other is not mine:
                moved = mine[::-1] if op[3] else mine
                other.extend(moved)
                for i in range(len(bundles)):
                    if bundles[i] is mine:
                        del bundles[i]
                        break
        elif op[0] == 3:
            answers.append(at + 1)
        else:
            other, there = locate(op[2])
            answers.append(abs(at - there) - 1 if other is mine else -1)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    arity = [0, 1, 3, 1, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, bundle_places(n, ops))))


main()
