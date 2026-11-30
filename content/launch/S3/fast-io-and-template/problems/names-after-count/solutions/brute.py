import sys

# Plainly correct: find the surname of every name by walking back to the last space. Collect the
# distinct surnames, put them in order by repeatedly taking the smallest, and for each surname
# walk all names from the top. O(n * number of surnames).
lines = sys.stdin.read().split("\n")
n = int(lines[0])
names = lines[1:n + 1]


def last_word(name):
    k = len(name)
    while k > 0 and name[k - 1] != " ":
        k -= 1
    return name[k:]


left = []
for name in names:
    s = last_word(name)
    if s not in left:
        left.append(s)
result = []
while left:
    smallest = left[0]
    for s in left:
        if s < smallest:
            smallest = s
    left.remove(smallest)
    family = [name for name in names if last_word(name) == smallest]
    result.append(smallest + " " + str(len(family)))
    result.extend(family)
print("\n".join(result))
