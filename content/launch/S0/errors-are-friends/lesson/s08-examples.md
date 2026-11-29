Each example starts with a broken program. The fixed version is in the code tabs; run it.

**Example 1: compile error.** The program should print `Cups: 4`. The line `cout << "Cups: " << cups << "\n"` has no `;` at the end, so `g++` says `expected ';' before 'return'` (Java: `';' expected`). We read line 6, see the missing `;`, add it, and compile again.

**Example 2: runtime error.** A tiffin bill of `total` rupees is split among `people`. The input `120 4 0` gives total 120, people 4 and absent 0. The broken line was `int share = total / absent;`. Since `absent` is 0, C++ stops with `Floating point exception` and Java with `ArithmeticException: / by zero`. The question is not "how do I stop the crash?" but "why is this value zero?". The share belongs to the people who eat, so we divide by `people`: 120 / 4 = 30.

**Example 3: wrong answer.** The output must be `Name: Ishaan` and then `City: Pune`. The broken program printed the city line first. No error appears; only the comparison table from the Wrong Answer section shows the swap. We move the name line above the city line.

Change the input in each fixed program and predict the output before you run it.
