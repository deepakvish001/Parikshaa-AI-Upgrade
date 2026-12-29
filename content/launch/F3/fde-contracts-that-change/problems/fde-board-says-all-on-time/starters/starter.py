import json


def board(wagons):
    delays = [w.get("late_min") or 0 for w in wagons]
    loads = [w.get("tonnes") or 0 for w in wagons]
    on_time = sum(1 for d in delays if d <= 15)
    late = sum(1 for d in delays if d > 15)
    n = len(delays)
    return {
        "on_time": on_time,
        "late": late,
        "not_told": len(wagons) - on_time - late,
        "average": (2 * sum(delays) + n) // (2 * n),
        "tonnes": sum(loads),
    }


def main():
    for _ in range(int(input())):
        print(json.dumps(board(json.loads(input())), sort_keys=True))


main()
