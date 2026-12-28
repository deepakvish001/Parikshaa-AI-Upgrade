import sys
import math


def log_chances(row):
    top = max(row)
    whole = top + math.log(sum(math.exp(v - top) for v in row))
    return [v - whole for v in row]


def student_loss(logits, teacher, labels, heat, mix):
    n = len(logits)
    hard = soft = 0.0
    slopes = []
    for row, saved, y in zip(logits, teacher, labels):
        plain = log_chances(row)
        warm = log_chances([v / heat for v in row])
        raised = [c ** (1.0 / heat) if c > 0 else 0.0 for c in saved]
        whole = sum(raised)
        goal = [r / whole for r in raised]
        hard -= plain[y] / n
        for g, w in zip(goal, warm):
            if g > 0:
                soft += heat * heat * g * (math.log(g) - w) / n
        out = []
        for j in range(len(row)):
            a = math.exp(plain[j]) - (1.0 if j == y else 0.0)
            b = heat * (math.exp(warm[j]) - goal[j])
            out.append(((1 - mix) * a + mix * b) / n)
        slopes.append(out)
    return hard, soft, (1 - mix) * hard + mix * soft, slopes


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, heat, mix = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        labels = [int(x) for x in data[at:at + n]]
        at += n
        tables = []
        for _ in range(2):
            tables.append([[float(x) for x in data[at + i * k:at + i * k + k]] for i in range(n)])
            at += n * k
        hard, soft, total, slopes = student_loss(tables[0], tables[1], labels, heat, mix)
        print("%.8f %.8f %.8f" % (hard, soft, total))
        for row in slopes:
            print(" ".join("%.8f" % v for v in row))


main()
