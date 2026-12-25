import sys


def trolley_run(n, commands):
    # Return (rooms with a packet, final room).
    packet = [0] * (n + 1)
    room, step, count = 1, 1, 0
    for cmd in commands:
        if cmd == "T":  # viz: act
            step = -step
        elif cmd == "D":
            packet[room] = 1 - packet[room]
            count += 1 if packet[room] else -1
        elif n > 1:
            if room + step < 1 or room + step > n:
                step = -step
            else:
                room += step
    return count, room


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    commands = data[1]
    print(*trolley_run(n, commands))


main()
