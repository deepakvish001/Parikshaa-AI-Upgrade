import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = data[1:1 + n]
    # bal = (Ramu's kilos) - (Shamu's kilos) over sacks 1..i. Sacks 1, 3, 5, ... are Ramu's.
    # Sacks l..r are fair exactly when bal after r equals bal after l - 1.
    seen = {0: 1}  # bal after 0 sacks is 0
    bal = 0
    ans = 0  # viz: start
    for i in range(1, n + 1):
        x = int(w[i - 1])
        bal += x if i % 2 == 1 else -x
        before = seen.get(bal, 0)  # earlier points with the same balance: each one starts a fair stretch
        ans += before
        seen[bal] = before + 1  # viz: add
    sys.stdout.write(str(ans) + "\n")


main()
