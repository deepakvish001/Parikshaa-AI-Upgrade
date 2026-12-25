import sys


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    at = "-"
    speed = ordinary = streak = 0
    for i in range(q):
        op = data[2 + i]
        if op == "D":
            if at != "-":
                if speed and ordinary:
                    if streak < k:
                        at = "S"
                        speed -= 1
                        streak += 1
                    else:
                        at = "O"
                        ordinary -= 1
                        streak = 0
                else:
                    streak = 0
                    if speed:
                        at = "S"
                        speed -= 1
                    elif ordinary:
                        at = "O"
                        ordinary -= 1
                    else:
                        at = "-"
        elif at == "-":
            at = op
        elif op == "S":
            speed += 1
        else:
            ordinary += 1
        print(at, speed, ordinary)


main()
