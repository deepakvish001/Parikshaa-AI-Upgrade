import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def digits(k):
    return "".join(rng.choice("0123456789") for _ in range(k))


def spaced(d):
    r = rng.random()
    if r < 0.4 or len(d) < 6:
        return d
    if r < 0.7:
        return d[:5] + rng.choice([" ", "-", "  "]) + d[5:]
    return d[:3] + "-" + d[3:6] + rng.choice([" ", ".", "-"]) + d[6:]


def mobile():
    r = rng.random()
    if kind == "nines" or r < 0.25:
        return rng.choice(["91", "919", "9191", "911"]).ljust(4, rng.choice("0189")) + digits(6)
    return rng.choice("6789") + digits(9)


def piece(std, old):
    r = rng.random()
    if kind == "strange" and r < 0.6 or r < 0.12:
        return rng.choice(["", "NA", "-", "+65 " + rng.choice("68") + digits(7), "0044 20" + digits(8), "+1 415 " + digits(7), "+0091 " + mobile(),
                           digits(rng.randint(1, 14)), "0" + digits(9), "+91 0" + digits(10), "+91 " + digits(8), "91" + digits(9), "+91 00" + digits(9), "0 " + digits(10 - len(std)), "00" + mobile()])
    if kind == "local" and r < 0.6 or r < 0.3:
        body = rng.choice("123456789") + digits(9 - len(std))
        if rng.random() < 0.2:
            body = "91" + body[2:]
        text = rng.choice(["", "Ph ", "Tel. "]) + rng.choice([body, body, "0" + std + "-" + body, "(0" + std + ") " + body, "+91 " + std + " " + body])
    else:
        m = rng.choice(old) if old and rng.random() < 0.3 else mobile()
        old.append(m)
        text = rng.choice(["", "", "", "Mob ", "Mob. "]) + rng.choice(["", "", "0", "+91 ", "+91-", "+91", "91", "91 ", "0091 ", "+91 (0) ", "+91 0", "910", "+ 91 "]) + spaced(m)
    if rng.random() < 0.3:
        text += rng.choice(["", " "]) + rng.choice(["ext", "ext.", "Extn", "EXTN. ", "x", "X ", "ext "]) + digits(rng.choice([1, 2, 3, 4, 5, 5]))
    elif rng.random() < 0.1:
        text += rng.choice([" (R)", " home", " "])
    return text


print(t)
for _ in range(t):
    std = rng.choice(["11", "141", "80", "22", "744", "2976", "20", "79"])
    cells = []
    for _ in range(rng.randint(0, n)):
        old = []
        cell = piece(std, old)
        for _ in range(rng.choice([0, 0, 0, 1, 1, 2])):
            more = cell + rng.choice(["/", " / ", ", ", ";", ","]) + piece(std, old)
            cell = more if len(more) <= 80 else cell
        cells.append(cell)
    print(json.dumps({"std": std, "cells": cells}))
