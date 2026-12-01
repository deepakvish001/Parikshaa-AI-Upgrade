import sys

# Wrong greedy: sorts the kinds by their whole weight c * u. A kind with 100 crates of 2 kg
# weighs 200 kg in all, but with 2 free slots one 50 kg crate is worth far more.
data = sys.stdin.buffer.read().split()
m, cap = int(data[0]), int(data[1])
kinds = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
kinds.sort(key=lambda k: -k[0] * k[1])
left, total = cap, 0
for c, u in kinds:
    take = min(c, left)
    total += take * u
    left -= take
print(total)
