import sys

def reject(why):
    print(why)
    sys.exit(1)

def main():
    with open(sys.argv[1]) as f:
        data = f.read().split()
    with open(sys.argv[2]) as f:
        expected = f.read().split()
    with open(sys.argv[3]) as f:
        got = f.read().split()
    q = int(data[0])
    if len(got) != q:
        reject("wrong number of answers")
    for i in range(q):
        n, s = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        walk = got[i]
        if walk == "NO":
            if expected[i] != "NO":
                reject(f"patient {i + 1}: a walk exists")
            continue
        if len(walk) != n:
            reject(f"patient {i + 1}: the walk does not have n minutes")
        height = 0
        total = 0
        for move in walk:
            if move == "U":
                height += 1
            elif move == "D":
                height -= 1
            else:
                reject(f"patient {i + 1}: only U and D are allowed")
            if height < 0:
                reject(f"patient {i + 1}: the walk goes below step 0")
            total += height
        if height != 0:
            reject(f"patient {i + 1}: the walk does not end on step 0")
        if total != s:
            reject(f"patient {i + 1}: the effort is {total}, not {s}")
        if expected[i] == "NO":
            reject(f"patient {i + 1}: a valid walk where the reference has none")

main()
