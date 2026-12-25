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
            continue
        code = ord(ch) + shift
        if code > base + 25:
            code -= 26
        out.append(chr(code) if code < 127 else "?")
        shift += 1
    return "".join(out)


def main():
    for _ in range(int(input())):
        k = int(input())
        label = input()
        print(f"[{seal(label, k)}]")


main()
