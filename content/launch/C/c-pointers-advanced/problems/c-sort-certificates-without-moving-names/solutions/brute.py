def main():
    words = open(0).read().split()
    names = words[1:]
    left = list(range(len(names)))
    out = []
    while left:
        best = left[0]
        for i in left:
            if names[i] < names[best] or (names[i] == names[best] and i > best):
                best = i
        left.remove(best)
        out.append(best + 1)
    print(*out)


main()
