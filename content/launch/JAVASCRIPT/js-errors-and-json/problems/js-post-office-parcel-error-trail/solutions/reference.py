def main():
    q = int(input())
    for _ in range(q):
        parts = input().split()
        k, d = int(parts[0]), int(parts[1])
        kind, word, code = parts[2], parts[3], parts[4]
        names = parts[5:]
        if kind == "ok":
            print("ok", word)
        elif kind == "bug":
            print("bug", word)
        else:
            chain = [name + " failed" for name in names[:d]]
            chain.append(word)
            if code == "e":
                chain.append("")
            elif code != "-":
                chain.append(code)
            print("lost " + " <- ".join(chain))


main()
