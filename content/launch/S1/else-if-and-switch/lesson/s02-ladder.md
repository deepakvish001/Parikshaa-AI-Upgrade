```text
if (condition 1) {
    ...
} else if (condition 2) {
    ...
} else if (condition 3) {
    ...
} else {
    ...   // none of them was true
}
```

The program checks the conditions **from the top** and runs the block of the **first** true one. Then it jumps past the whole ladder. **At most one block runs**, and with a final `else`, exactly one.

Example 1 turns marks into a grade. For 82: is it ≥ 90? No. Is it ≥ 75? Yes: print `B` and stop. The rung `>= 50` is never asked, even though 82 ≥ 50 is also true. That is the power of a ladder: each rung can assume every rung above it was false. So `else if (marks >= 75)` really means "75 to 89".

Example 2 sorts a number into positive, negative or zero. The `else` catches the only case left, 0.
