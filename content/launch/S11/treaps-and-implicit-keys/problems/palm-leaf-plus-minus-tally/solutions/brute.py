import sys


def alternating_readings(a, ops):
    line = list(a)
    answers = []
    for op in ops:
        kind, l, r = op[0], op[1], op[2]
        piece = [line[i] for i in range(l - 1, r)]
        if kind == 1:
            rest = [line[i] for i in range(len(line)) if i < l - 1 or i >= r]
            line = rest[:op[3]] + piece + rest[op[3]:]
        elif kind == 2:
            piece.reverse()
            line[l - 1:r] = piece
        else:
            total = 0
            sign = 1
            for x in piece:
                total += sign * x
                sign = -sign
            answers.append(total)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 3, 2, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, alternating_readings(a, ops))))


main()
