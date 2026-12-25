A bus stand has two gates. Buses are noted down in any order, each with the minute at which it will leave. The clerk at a gate always **calls the bus with the smallest minute first**.

**Write the class `EarliestBoard`**, one board for one gate, with these four functions:
- `void add(int t)` notes a bus leaving at minute `t`. Two buses may have the same minute.
- `int call()` removes one bus with the smallest minute and returns that minute, or `-1` if no bus waits.
- `int earliest()` returns the smallest minute without removing anything, or `-1` if no bus waits.
- `int waiting()` returns how many buses wait.

The program around the class is written for you: it makes two boards and keeps them apart.
