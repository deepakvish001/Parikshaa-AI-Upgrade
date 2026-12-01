import sys

# Plainly correct: keep 1 sample word per family; put each word into the first family whose sample
# turns into it with 1 shift, or start a new family.


def same_family(u, v):
    if len(u) != len(v):
        return False
    k = (ord(v[0]) - ord(u[0])) % 26
    return all((ord(a) - 97 + k) % 26 == ord(b) - 97 for a, b in zip(u, v))


data = sys.stdin.read().split()
n = int(data[0])
reps, sizes = [], []
for w in data[1:1 + n]:
    for f in range(len(reps)):
        if same_family(reps[f], w):
            sizes[f] += 1
            break
    else:
        reps.append(w)
        sizes.append(1)
print(len(reps), max(sizes))
