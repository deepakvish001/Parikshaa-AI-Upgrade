import sys


def damp_damage(a, ops):
    line = list(a)
    answers = []
    for op in ops:
        if op[0] == 1:
            kept, gone = [], 0
            for i in range(len(line)):
                value = line[i]
                if op[1] - 1 <= i < op[2]:
                    value -= op[3]
                if value > 0:
                    kept.append(value)
                else:
                    gone += 1
            line = kept
            answers.append(gone)
        elif op[0] == 2:
            block = line[op[1] - 1:op[2]]
            rest = line[:op[1] - 1] + line[op[2]:]
            line = rest[:op[3]] + block + rest[op[3]:]
        elif op[0] == 3:
            line.insert(op[1], op[2])
        else:
            total = 0
            for i in range(op[1] - 1, min(op[2], len(line))):
                total += line[i]
            answers.append(total)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 3, 3, 2, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, damp_damage(a, ops))))


main()
