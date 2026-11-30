# A more literal way: write down the whole chain of numbers in a list, then count the moves.
# A chain of k numbers has k - 1 moves between them.
import sys

n = int(sys.stdin.read().split()[0])
chain = [n]
while chain[-1] != 1:
    last = chain[-1]
    chain.append(last // 2 if last % 2 == 0 else 3 * last + 1)
print(len(chain) - 1)
