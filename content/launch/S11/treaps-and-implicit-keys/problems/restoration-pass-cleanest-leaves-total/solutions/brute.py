import sys


def restore_leaves(a, ops):
    leaves = list(a)
    answers = []
    for op in ops:
        x = op[1]
        if op[0] == 1:
            for i in range(len(leaves)):
                if leaves[i] >= x:
                    leaves[i] -= x
        elif op[0] == 2:
            leaves.append(x)
        else:
            order = sorted(leaves)
            total = 0
            for i in range(x):
                total += order[i]
            answers.append(total)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 1, 1, 1]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, restore_leaves(a, ops))))


main()
