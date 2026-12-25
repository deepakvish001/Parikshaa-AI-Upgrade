def seal(label, k):
    out = []
    shift = k
    for ch in label:
        if "a" <= ch <= "z":
            base = ord("a")
        elif "A" <= ch <= "Z":
            base = ord("A")
        else:
            out.append(ch)
            shift += 1
            continue
        out.append(chr(base + (ord(ch) - base + shift) % 26))
        shift += 1
    return "".join(out)


def main():
    for _ in range(int(input())):
        k = int(input())
        label = input()
        print(f"[{seal(label, k)}]")


main()
