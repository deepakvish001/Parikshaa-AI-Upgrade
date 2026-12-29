q = int(input())
epoch, booth_bits, seq_bits, slip = [int(x) for x in input().split()]
given = {}
for _ in range(q - 1):
    booth, now = [int(x) for x in input().split()]
    times = given.setdefault(booth, [])
    newest = max(times + [-1])
    time = max(newest, now)
    used = times.count(time)
    if newest - now > slip:
        print("wait", newest - now)
    elif used == 2 ** seq_bits:
        print("wait", time + 1 - now)
    else:
        times.append(time)
        print(((time - epoch) * 2 ** booth_bits + booth) * 2 ** seq_bits + used)
