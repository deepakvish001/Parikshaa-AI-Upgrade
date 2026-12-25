import sys


def no(reason):
    print(reason)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n = data[0]
best, weight, change = data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:]
want = int(open(sys.argv[2]).read().split()[0])
words = open(sys.argv[3]).read().split()
if len(words) != n + 1:
    no(f"expected {n + 1} integers, got {len(words)}")
for word in words:
    if not (word.isascii() and word.isdigit() and len(word) <= 18):
        no("the output has a word that is not a non-negative integer of at most 18 digits")
said, *plan = map(int, words)
for x in plan:
    if not 1 <= x <= 10**6:
        no("a temperature is outside 1 to 10^6")
loss = sum(abs(plan[i] - best[i]) * weight[i] for i in range(n))
loss += sum(abs(plan[i + 1] - plan[i]) * change[i] for i in range(n - 1))
if loss != said:
    no(f"the plan loses {loss}, not the printed {said}")
if loss > want:
    no(f"the loss {loss} is not the smallest, {want}")
if loss < want:
    no(f"the loss {loss} is better than the reference's {want}: the reference is wrong")
