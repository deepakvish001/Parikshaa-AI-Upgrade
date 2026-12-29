q = int(input())
words = input().split()
names = words[::2]
weights = [int(w) for w in words[1::2]]
given, rounds = [0] * len(names), 0
for _ in range(q - 1):
    word = input().split()
    if word[0] == "weight":
        weights[names.index(word[1])] = int(word[2])
        given, rounds = [0] * len(names), 0
        continue
    line = []
    for _ in range(int(word[1])):
        total = sum(weights)
        if total == 0:
            line.append("none")
            continue
        rounds += 1
        order = sorted(range(len(names)), key=lambda i: (given[i] * total - rounds * weights[i], i))
        given[order[0]] += 1
        line.append(names[order[0]])
    print(" ".join(line))
