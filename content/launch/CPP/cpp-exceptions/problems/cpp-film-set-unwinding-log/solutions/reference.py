import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for i in range(t):
        names = data[1 + 4 * i:4 + 4 * i]
        fail = int(data[4 + 4 * i])
        out.append("take %d" % (i + 1))
        built = []
        error = None
        for j, name in enumerate(names):
            if fail == j + 1:
                out.append(name + " broke")
                error = name
                break
            out.append("set " + name)
            built.append(name)
        whole = False
        if error is None:
            if fail == 4:
                out.append("check failed")
                error = "check"
            else:
                whole = True
                out.append("ready")
                out.append("action")
                if fail == 5:
                    error = "rain"
                else:
                    out.append("cut")
        if whole:
            out.append("wrap")
        out.extend("strike " + name for name in reversed(built))
        if error is not None:
            out.append("stop " + error)
    print("\n".join(out))


main()
