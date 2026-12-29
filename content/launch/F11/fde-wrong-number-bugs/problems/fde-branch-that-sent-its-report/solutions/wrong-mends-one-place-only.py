import json


def half_up(x, d):
    """x / d as the nearest whole number; a half goes up. This helper is right."""
    return (2 * x + d) // (2 * d)


def morning_sheet(branches, reports):
    latest = {}
    for r in reports:
        if r["sold"] is not None:
            latest[r["branch"]] = r["sold"]
    sent = [b for b in branches if latest.get(b)]
    waiting = [b for b in branches if not latest.get(b)]
    total = sum(latest[b] for b in sent)
    return {
        "sent": sent,
        "waiting": waiting,
        "total": total,
        "average": half_up(total, len(sent)) if sent else None,
        "lowest": min(sent, key=latest.get) if sent else None,
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(morning_sheet(case["branches"], case["reports"]), sort_keys=True))


main()
