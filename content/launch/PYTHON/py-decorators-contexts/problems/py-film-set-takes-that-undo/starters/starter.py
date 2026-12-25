import sys


class Cut(Exception):
    pass


class Take:
    # TODO: write __init__, __enter__ and __exit__
    def __init__(self, props, name, soft, log):
        pass
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc, tb):
        return False


def play(steps, props, log):
    for step in steps:
        op = step[0]
        if op == "put":
            props.setdefault(step[1], []).append(step[2])
        elif op == "drop":
            props.pop(step[1], None)
        elif op == "see":
            items = props.get(step[1])
            log.append("see " + step[1] + " " + (str(len(items)) + " " + items[-1] if items else "-"))
        elif op == "cut":
            raise Cut()
        else:
            with Take(props, step[1], op == "soft", log):
                play(step[2], props, log)


def main():
    lines = sys.stdin.read().split("\n")
    top = []
    stack = [top]
    for line in lines[1:int(lines[0]) + 1]:
        step = line.split()
        if step[0] == "end":
            stack.pop()
        elif step[0] in ("soft", "hard"):
            inside = []
            stack[-1].append((step[0], step[1], inside))
            stack.append(inside)
        else:
            stack[-1].append(tuple(step))
    props = {}
    log = []
    for step in top:
        try:
            play([step], props, log)
        except Cut:
            log.append("lost")
    for key in sorted(props):
        log.append(key + " " + " ".join(props[key]))
    log.append("total " + str(len(props)))
    print("\n".join(log))


main()
