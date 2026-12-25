import sys


def slide_leaves(a, ops):
    line = list(a)
    answers = []
    for op in ops:
        if op[0] == 1:
            at = op[1] - 1
            while at + 1 < len(line) and line[at + 1] < line[at]:
                line[at], line[at + 1] = line[at + 1], line[at]
                at += 1
            answers.append(at + 1)
        elif op[0] == 2:
            i, j = op[1] - 1, op[2] - 1
            while i < j:
                line[i], line[j] = line[j], line[i]
                i += 1
                j -= 1
        elif op[0] == 3:
            line.insert(op[1], op[2])
        else:
            answers.append(line[op[1] - 1])
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 1, 2, 2, 1]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, slide_leaves(a, ops))))


main()
