Show one truck's numbered messages in order. When a number is missing, wait, then ask for it again, then go on without it.

A flower exporter's screen tells each truck's story, such as "door open" and "door shut". The box in the truck numbers its messages 1, 2, 3, … The screen stood still all afternoon because message 412 had never come.

**Write the class `InOrder`** for one truck. `InOrder(box, wait, give_up)` starts with nothing shown; the first number is 1. **Both methods return the list of the numbers that can be shown now**, in order, or `[]`.

`take(at, n)`: message `n` came at second `at`.

- If `n` was shown, is held or was skipped, ignore it.
- Otherwise hold it; it is no longer missing. Every smaller number that has not come and was not known to be missing is **missing since `at`**.
- Then show the next number, and the next, as long as they are held.

`tick(at)`: the clock, called now and then. In this order:

1. Skip every missing number that was **asked for** `give_up` seconds ago or more. It is not waited for any longer.
2. Take all numbers missing for `wait` seconds or more and **not asked for yet**. If there are any, call `box.ask(numbers)` **once**, with all of them from small to large. Each number is asked for only once.
3. Show what can be shown now, passing over the skipped numbers.
