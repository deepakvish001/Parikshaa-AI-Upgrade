## Problem

**Pack a time, a machine number and a small count into one number, and take such a number apart again.**

```text
Input         Output
8             8
1000 2 3      9
make 1000 1   24
make 1000 1   72
make 1000 3   32 1
make 1002 1   0 4
since 1001    1002 1 0
since 1000
read 72
```

With 5 lower bits, one millisecond is worth 32. So 1002 gives 64, machine 1 adds 8 and sequence 0 adds nothing: 72.

## Understand The Problem

- Two machines never clash, because their machine bits differ.
- One machine never clashes with itself, because either the time or the sequence differs.
- Nobody is asked over the network, so a parcel gets its id even when the line to the head office is dead.

> **Note:** The count of ids in a millisecond belongs to one machine. Another machine starts at 0 too.

## Coming Up With The Solution

### Example 1: taking an id apart

Take `epoch` 0, `machine_bits` 2, `seq_bits` 2 and the id 45, in binary 10 11 01. The lowest two bits are 1, the next two are 3, and what is left is 2. So machine 3 made it at time 2, as its second parcel there.

**Why this example?** The same borders are used on both ways. If one shift is wrong, `read` gives other numbers than `make` took.

### Brute force

Keep all stamps and count the equal ones each time. With 2000 parcels that is up to 2000 steps for one id, on a list that never gets shorter.

### Optimal

`first(time)` moves the time part above both lower parts. `make` adds the machine and the sequence below it. As the clock never goes back, the last millisecond and its sequence number are all the memory a machine needs. `read` shifts to the right and uses masks.

## Writing The Solution

Make one `ParcelIds`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(1).

Common mistake: Putting the machine number on top. The ids stay unique, but the parcels of one evening are spread over the whole range, and `since` can no longer be one comparison.

**The order of the bits decides what the ids sort by, so put first what you will ask for.**
