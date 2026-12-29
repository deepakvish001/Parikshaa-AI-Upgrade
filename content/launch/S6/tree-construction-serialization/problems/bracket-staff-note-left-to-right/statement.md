Read a binary tree written in one line with brackets, and print its badge numbers in roll call order.

- Each person is written as their **badge number**.
- After a number there can be up to two bracket groups: the first is the **left** team, the second the **right** team. Each team is written the same way.
- A person with only a right team has an empty pair `()` first. A missing right team is not written.
- Roll call order: everyone in the left team, then the person, then everyone in the right team.

**Return the badge numbers in roll call order.** Different people may have the same badge number.

Write the function `noteOrder(note)` (in Python and C: `note_order`).
