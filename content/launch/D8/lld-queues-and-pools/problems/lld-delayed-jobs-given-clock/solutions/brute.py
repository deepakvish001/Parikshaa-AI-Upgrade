import sys


rows = sys.stdin.read().split("\n")
clock, made = 0, 0
plan = []  # [due, ticket, period, kind, name, extra]
log = []


def add(wait, period, kind, name, extra=0):
    global made
    made += 1
    plan.append([clock + wait, made, period, kind, name, extra])
    return made


def cancel(ticket):
    for entry in plan:
        if entry[1] == ticket:
            plan.remove(entry)
            return "yes"
    return "no"


def run_due():
    ran = 0
    while plan:
        first = min(plan, key=lambda entry: entry[:2])
        due, ticket, period, kind, name, extra = first
        if due > clock:
            break
        if period:
            first[0] += period
        else:
            plan.remove(first)
        ran += 1
        if kind == "chain":
            log.append(f"{name}({add(extra, 0, 'after', name + '-next')})")
        elif kind == "stop":
            log.append(f"{name}({cancel(extra)})")
        else:
            log.append(name)
            if kind == "nudge":
                log.append(f"{name}({run_due()})")
    return ran


for row in rows[1:1 + int(rows[0])]:
    kind, *a = row.split()
    if kind == "tick":
        clock += int(a[0])
        log.clear()
        print(f"{run_due()}: {' '.join(log) or '-'}")
    elif kind == "next":
        print(min(entry[0] for entry in plan) if plan else "-")
    elif kind == "cancel":
        print(cancel(int(a[0])))
    else:
        wait = int(a[0])
        print(add(wait, wait if kind == "every" else 0, kind, a[-1], int(a[1]) if len(a) == 3 else 0))
