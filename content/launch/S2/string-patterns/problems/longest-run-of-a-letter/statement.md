You get `t` words, one per line. **For each word, print the letter of its longest run and the length of that run.** A **run** is a group of the same letter next to each other that cannot be made longer. `coffee` has the runs `c`, `o`, `ff` and `ee`.

Write the function `longestRun(w)`. It gets one word and returns the letter, one space and the length, like `f 2`. The program around it reads the words and prints what your function returns.

If two or more runs are equally long, use the one that **comes first** in the word. The same letter in two different places makes two different runs: `aabaa` has two runs of `a`, each of length 2. A word of one letter has one run of length 1.
