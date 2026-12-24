## Problem

**Find the fullest the tray ever gets and which file made it so.**

```text
Input     Output
4         3 6
4 2 7 6
```

Files 4, 2 and 6 are put without any signing in between, so the tray holds 3 and file 6 made it 3.

## Understand The Problem

- `-1` means there is no file on that side.
- The tray gives back the file put last.
- The first number is a count, the second is a file number.

> **Note:** A right file is picked up only after its parent has left the tray. So right turns never make the tray fuller.

## Coming Up With The Solution

### Example 1: a tree that leans both ways

Take `5 3 8 -1 4`. Put 5, then 3, so the tray holds 2. File 3 has no left, so it is signed and 4 is picked up and put: 2 again. Then 4 and 5 are signed, and 8 is put: 1. The answer is 2 and file 3.

**Why this example?** The tray reaches size 2 twice, which tests the rule about the first time.

### Brute force

For every file, count how many ancestors have it on their left side, and add one. It is right, but on a long line this takes billions of steps.

### Optimal

Do what the clerk does. Keep a stack. While you hold a node, push it, check the size, and move left. When you hold nothing, pop a node and move to its right child. Each node is pushed once and popped once, so the whole run is linear. Save the file only when the size becomes strictly larger.

## Writing The Solution

Read the input, call `trayPeak`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clerk-tray-largest-pile-of-fil-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: answering the height of the tree. A right line has a large height and a tray of 1.

**In an iterative inorder walk, only left moves grow the stack.**
