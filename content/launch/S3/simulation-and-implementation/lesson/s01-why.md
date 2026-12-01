Open the first 2 problems of a Codeforces Div. 2 or Div. 3 round. The statement tells you exactly what happens, step by step, and your job is to make the computer do the same. These are **implementation** problems. When you replay a process (a robot walks, a line moves, a clock ticks), it is called **simulation**.

They look easy, and that is the trap. The idea takes a minute, but the code has 10 places to go wrong: a wrong index, a missed rule, a robot that walks off the grid. Most Wrong Answers on problem A come from these slips, not from a wrong idea.

This lesson gives you a way of working that removes most slips:

1. turn the statement into a numbered checklist;
2. choose the state you keep;
3. write small helpers with clear names;
4. test the corner cases on purpose;
5. notice when the process is too long, and jump with a cycle or a formula.
