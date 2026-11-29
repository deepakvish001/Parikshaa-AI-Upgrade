import sys

# Bug: walks the days with recursion, one call per day. Python stops at about 1000 nested calls
# (RecursionError), so every passbook longer than that crashes.
MOD = 10 ** 9 + 7
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]


def walk(i, balance):
    if i == n:
        return balance, 0
    balance += int(s[i])
    last, rest = walk(i + 1, balance)
    return last, (balance + rest) % MOD


last, total = walk(0, 0)
print(last)
print(total)
