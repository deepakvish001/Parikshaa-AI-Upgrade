Rating systems differ in detail, but the idea is the same:

- Before a round, your rating predicts your rank in it.
- Your **performance** is the rating at which your actual rank would be the expected one.
- Your rating moves by a part of the gap: **performance above rating means up, below means down.** The change is the **delta**.

A toy model, not any real site's formula: delta = (performance − rating) / 4.

| Round | Rating before | Performance | Delta | Rating after |
|---|---|---|---|---|
| 1 | 1000 | 1160 | +40 | 1040 |
| 2 | 1040 | 1120 | +20 | 1060 |
| 3 | 1060 | 860 | −50 | 1010 |
| 4 | 1010 | 1210 | +50 | 1060 |
| 5 | 1060 | 1180 | +30 | 1090 |
| 6 | 1090 | 1190 | +25 | 1115 |

Round 3 was bad: a misread line and an early WA. Still, the rating rose by 115 over 6 rounds. Read the trend over 5 to 10 rounds, not 1 delta.

**Why it drops:** your performance was below your rating: a slow start, an overflow WA, a tired day.
