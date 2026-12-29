A flower exporter's screen tells the story of each truck: door open, door shut, engine off, engine on. It must be told **in order**. The box in the truck numbers its messages 1, 2, 3, … One day the screen showed "door shut" before "door open", and the next day it stood still all afternoon because message 412 had never come. A missing message is mostly only late, so first wait. Then ask the box, which can send a message again. And if that does not help, go on without it.

**Write the class `InOrder`** for one truck. `InOrder(box, wait, give_up)` starts with nothing shown; the first number is 1. Both methods return the list of the numbers that can be **shown now**, in order, and `[]` if there are none.

`take(at, n)`: message `n` came at second `at`.

- If `n` was shown already, is held already, or was skipped, ignore it.
- Otherwise hold it; if it was missing, it is not any more. Every smaller number that has not come and was not known to be missing is **missing since `at`**.
- Then show the next number, and the next, as long as they are held.

`tick(at)`: the clock, called now and then. In this order:

1. Every missing number that was **asked for** `give_up` seconds ago or more is skipped: it will not be waited for any longer.
2. Take all numbers that are missing for `wait` seconds or more and have **not been asked for yet**. If there are any, call `box.ask(numbers)` **once**, with all of them from small to large. Each number is asked for only once.
3. Show what can be shown now, passing over the skipped numbers.
