import sys


def pairing_repairs(a, ops):
    line = list(a)
    other = {"(": ")", ")": "("}
    answers = []
    for op in ops:
        kind, l, r = op[0], op[1], op[2]
        piece = line[l - 1:r]
        if kind == 1:
            line[l - 1:r] = [other[c] for c in reversed(piece)]
        elif kind == 2:
            rest = line[:l - 1] + line[r:]
            line = rest[:op[3]] + piece + rest[op[3]:]
        elif kind == 3:
            line[l - 1:r] = [other[c] for c in piece]
        elif len(piece) % 2:
            answers.append(-1)
        else:
            opened = closed = 0
            for c in piece:
                if c == "(":
                    opened += 1
                elif opened:
                    opened -= 1
                else:
                    closed += 1
            answers.append((opened + 1) // 2 + (closed + 1) // 2)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = data[pos].decode()
    pos += 1
    arity = [0, 2, 3, 2, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, pairing_repairs(a, ops))))


main()
