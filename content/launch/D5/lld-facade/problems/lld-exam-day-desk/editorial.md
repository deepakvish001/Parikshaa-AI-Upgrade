## Problem

**Seat students through one desk that asks four systems, singly or as a whole group.**

```text
Input          Output
8              give 7 1
hall 2         seat 1 paper 10b
student 7 10   seat 1 paper 10b
student 12 9   fees
owes 12 50     unknown
arrive a 7
arrive a 7
arrive b 12
arrive a 40
```

Roll 7 gets seat 1 once and hears the same answer again. Roll 12 has fees due, and roll 40 is unknown.

## Understand The Problem

- Each system knows one thing: classes, fees, seats or papers.
- The desk knows how they fit together, and nothing more.
- Seats change without this desk, so its own list would soon be wrong.

> **Note:** A facade does not lock the systems away. The office still uses `Seating` directly.

## Coming Up With The Solution

### Example 1: three friends and two free seats

Roll 5 sits already, rolls 6 and 8 do not, and two seats are free. The group 5, 6, 8 needs only two seats, so 6 and 8 are seated. If roll 8 had fees due, nobody would get a seat, not even roll 6, who comes earlier in the list.

**Why this example?** It shows both parts of the rule: count only the missing seats, and check everybody before the first is seated.

### Brute force

Let the desk keep a list of its seats and call `arrive` for each friend. The list misses the other desk. And when the third friend is refused, two already sit.

### Optimal

Keep the four objects and no other state. A private method holds the two checks that a single student and a group share. For a group the desk only asks at first: any problem, who has no seat, are there enough. After the last question nothing can fail, so all the seats are given in one go.

```text
    desk a: ExamDesk        desk b: ExamDesk         office
       arrive, arriveGroup, leave      |               |
           |                           |               |
           +---------+-----------------+               |
                     v  the same four objects          |
      +-----------+-----------+-----------+            |
      v           v           v           v            |
   Students     Fees       Seating      Papers         |
   classOf      due        seatOf       paperFor       |
                           free, give  <---------------+
                           giveBack
```

## Writing The Solution

Make one `ExamDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g) calls for a group of g and the extra space is O(g).

Common mistake: Mixing asking and acting in one loop. The answer `refused` is right, but some friends have a seat now, and `free` shows it.

**Ask everything first, then act, and leave the state with its owner.**
