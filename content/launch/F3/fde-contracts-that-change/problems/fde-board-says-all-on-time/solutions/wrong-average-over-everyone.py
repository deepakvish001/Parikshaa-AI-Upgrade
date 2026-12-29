import json


def board(wagons):
    delays = [w["late_min"] for w in wagons if w.get("late_min") is not None]
    loads = [w["tonnes"] for w in wagons if w.get("tonnes") is not None]
    on_time = sum(1 for d in delays if d <= 15)
    n = len(delays)
    return {
        "on_time": on_time,
        "late": n - on_time,
        "not_told": len(wagons) - n,
        "average": (2 * sum(delays) + len(wagons)) // (2 * len(wagons)) if n else None,
        "tonnes": sum(loads) if len(loads) == len(wagons) else None,
    }


def main():
    for _ in range(int(input())):
        print(json.dumps(board(json.loads(input())), sort_keys=True))


main()
