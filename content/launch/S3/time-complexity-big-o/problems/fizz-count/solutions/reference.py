import sys

out = []


def count_marked(n):
    # Inclusion-exclusion: multiples of 3, plus multiples of 5, minus the multiples of 15 counted twice.
    threes = n // 3                # viz: threes
    fives = n // 5                 # viz: fives
    both = n // 15                 # viz: both
    return threes + fives - both


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for q in range(t):
        n = int(data[1 + q])
        out.append(count_marked(n))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
