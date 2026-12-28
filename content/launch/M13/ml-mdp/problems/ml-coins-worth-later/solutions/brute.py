import sys


def worth_now(rewards, ends, gamma):
    out = []
    for i in range(len(rewards)):
        total, weight = 0.0, 1.0
        for j in range(i, len(rewards)):
            total += weight * rewards[j]
            weight *= gamma
            if ends[j] == 1:
                break
        out.append(total)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, gamma = int(data[at]), float(data[at + 1])
        at += 2
        rewards = [int(x) for x in data[at:at + n]]
        at += n
        ends = [int(x) for x in data[at:at + n]]
        at += n
        print(" ".join("%.6f" % x for x in worth_now(rewards, ends, gamma)))


main()
