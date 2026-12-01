In the second form, both pointers start on the left and move right. We call them **slow** and **fast**, or **write** and **read**.

- `fast` visits every element, one by one.
- `slow` marks where the next element we keep should go.

Remember 1 rule, the **invariant**: the front part that `slow` has built is already final. `slow` never passes `fast`, so we never overwrite a value not yet read. The work happens **in place**, with O(1) extra memory.

**Remove duplicates from a sorted list.** A school's gate scanner read some roll numbers twice: `3 3 7 9 9 9 12 15 15 21`. Copies sit side by side, because the list is sorted. Keep `roll[0]`. For each `fast`, if `roll[fast]` differs from the last kept number `roll[slow]`, move `slow` up 1 and copy it there. The first `slow + 1` places end up as `3 7 9 12 15 21`.

**Remove a value, keeping the order.** A cloud kitchen lists a day's orders in rupees, and 0 marks a cancelled one: `250 0 0 180 420 0 90 310 0`. `read` walks over every order. If it is not 0, copy it to `write` and move `write` up 1. We keep 5 orders, `250 180 420 90 310`, in their old order.

**Worked example 2** runs both. Each is a single pass: O(n) time.
