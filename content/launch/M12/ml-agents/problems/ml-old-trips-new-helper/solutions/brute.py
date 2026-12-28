import sys
from fractions import Fraction


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        E, S, A = [int(x) for x in data[at:at + 3]]
        gamma, clip = Fraction(data[at + 3]), Fraction(data[at + 4])
        at += 5
        policy = [[Fraction(x) for x in data[at + s * A:at + s * A + A]] for s in range(S)]
        at += S * A
        lens = [int(x) for x in data[at:at + E]]
        at += E
        n = sum(lens)
        state, action, logged, reward = [data[at + r * n:at + r * n + n] for r in range(4)]
        at += 4 * n
        first = [sum(lens[:i]) for i in range(E)]
        product = [Fraction(1)] * E
        old, new, fewest = 0.0, 0.0, None
        for t in range(max(lens)):
            top = total = square = Fraction(0)
            for i in range(E):
                gain = 0
                if t < lens[i]:
                    j = first[i] + t
                    product[i] *= policy[int(state[j])][int(action[j])] / Fraction(logged[j])
                    gain = int(reward[j])
                w = min(clip, product[i])
                top += w * gain
                total += w
                square += w * w
                old += float(gamma) ** t * gain / E
            count = 0.0
            if total > 0:
                new += float(gamma) ** t * float(top / total)
                count = float(total * total / square)
            if fewest is None or count < fewest:
                fewest = count
        print("%.6f %.6f %.6f" % (old, new, fewest))


main()
