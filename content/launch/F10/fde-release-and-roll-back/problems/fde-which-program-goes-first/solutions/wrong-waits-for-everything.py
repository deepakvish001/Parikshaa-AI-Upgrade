import json


def plan_night(release, installed):
    def number(version):
        return tuple(int(p) for p in version.split("."))

    missing, waits = [], {}
    for name, program in release.items():
        waits[name] = set()
        for other, oldest in program["needs"].items():
            if other not in release and other in installed and number(installed[other]) >= number(oldest):
                continue
            if other in release and number(release[other]["version"]) >= number(oldest):
                waits[name].add(other)
            else:
                missing.append([name, other, oldest])
    if missing:
        return {"missing": sorted(missing)}

    waves, done = [], set()
    while len(done) < len(waits):
        wave = sorted(n for n in waits if n not in done and waits[n] <= done)
        if not wave:
            break
        waves.append(wave)
        done.update(wave)
    if len(done) == len(waits):
        return {"waves": waves}

    def comes_back(start):
        seen, todo = set(), list(waits[start])
        while todo:
            n = todo.pop()
            if n == start:
                return True
            if n not in seen:
                seen.add(n)
                todo.extend(waits[n])
        return False

    return {"circle": sorted(n for n in waits if n not in done and comes_back(n))}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_night(case["release"], case["installed"]), sort_keys=True))


main()
