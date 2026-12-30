def deliver(call, sleep, jitter, base, cap, limit):
    status = call()
    for k in range(1, limit + 1):
        if status not in ("busy", "lost"):
            break
        full = min(cap, base * 2 ** (k - 1))
        sleep(full * jitter() // 100)
        status = call()
    return status


# ---- The program around your function. ----
def main():
    q = int(input())
    base, cap, limit = [int(x) for x in input().split()]
    numbers = [int(x) for x in input().split()]
    clock, used = 0, 0

    def sleep(ms):
        nonlocal clock
        clock += ms

    def jitter():
        nonlocal used
        used += 1
        return numbers[(used - 1) % len(numbers)]

    for _ in range(q - 2):
        name, *plan = input().split()
        begins = []

        def call():
            nonlocal clock
            status, ms = plan[min(len(begins), len(plan) - 1)].split(":")
            begins.append(clock)
            clock += int(ms)
            return status

        status = deliver(call, sleep, jitter, base, cap, limit)
        print(name, status, "calls", *begins, "end", clock)


main()
