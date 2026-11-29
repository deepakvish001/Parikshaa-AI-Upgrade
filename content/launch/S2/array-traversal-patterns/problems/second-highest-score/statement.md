A college quiz club in Hyderabad runs a buzzer round. A right answer adds points and a wrong answer takes points away, so a final score can be **negative**. Scores are whole numbers from -1000000000 to 1000000000.

The winner gets a trophy, and there is a **runner-up** prize too. The runner-up score is the **second highest distinct score**: the largest score that is **strictly smaller** than the top score. If two teams tie at the top, the runner-up score is still a different, lower number. For the scores `75 75 60`, the top score is 75 and the runner-up score is 60.

If every team has the same score, there is no runner-up score, and you print **NONE**.

The input has `t` test cases, one per quiz round. Write the function `secondHighest(a)`. It gets the array `a` of final scores of one round and returns the runner-up score, using **one walk** over the array with two variables. When there is no runner-up score, it returns a special value instead: `LLONG_MIN` in C++ and C, `Long.MIN_VALUE` in Java, `None` in Python and `null` in JavaScript. The program around it prints **NONE** for that value, and the number otherwise, one line per test case.
