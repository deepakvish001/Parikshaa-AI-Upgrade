## Problem

**Answer "there is no such PIN" without the database whenever that is safe, and never say it about a real one.**

```text
Input                Output
13                   110001 centre 1
10 5 2               400002 unknown 0
have 110001 centre   560011 unknown 1
have 560034 lake     560011 unknown 0
look 0 110001        560011 unknown 1
look 0 400002        560011 hill 1
look 1 560011        400002 port 1
look 5 560011        560034 lake 1
look 6 560011
open 7 560011 hill
look 7 560011
open 8 400002 port
look 8 400002
look 8 560034
```

400002 needs bit 6, which is off, so the answer costs nothing. 560011 passes by chance; one question makes a mark, and the mark answers until second 6.

## Understand The Problem

- The bits stop a scan, because most made-up codes hit a bit that is off.
- The marks stop the repeats of the few codes that pass.
- The limit protects the memory: whoever sends codes must not decide how much of it you use.

> **Note:** The more bits are on, the more made-up codes pass. In a real system the row is made large enough, and is built again from time to time.

## Coming Up With The Solution

### Example 1: an office that opens

One bit, limit 2. 300001 and 300002 are asked at 0 and marked. 300002 opens at 1. Its bits are turned on and its mark is thrown away, so the next look finds the office, and there is room for the mark of 300003.

**Why this example?** Forget the bits, and a code that did not pass before is refused for ever. Forget the mark, and it is refused until the mark dies.

### Brute force

Build the bits again from all codes for every look, and filter a list of marks. Right, but it needs the very list there is no memory for.

### Optimal

Turn bits on and never off, since a bit can belong to several codes. Keep the marks in a dictionary: it remembers the order of making, and because all lives are equal, the first mark is also the next to die. So when it is full, dropping the first is right, whether that one is dead or alive.

## Writing The Solution

Make one `PinDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(size + limit).

Common mistake: Marking each unknown code, also those the bits refuse. In a scan each code comes once, so these marks never help anybody, and they push out the ones that do.

**Let the cheap and certain check come first, and give every memory of nothing an end and a limit.**
