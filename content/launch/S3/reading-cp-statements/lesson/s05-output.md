The judge checks your output against a rule. Check 5 things:

- **YES/NO.** "Print each letter in any case" means `YES`, `yes` and `yEs` all pass. Otherwise print the word exactly as shown.
- **-1 when impossible.** Find the impossible case first; forgetting it is a classic WA.
- **"If there are several answers, print any."** A **special checker** tests whether your answer meets the conditions. Your output may differ from the sample and still be Accepted. Prove your answer; do not copy the sample.
- **Modulo 10^9 + 7.** Print the remainder after dividing by 1000000007, and take it during the work, or the numbers overflow first.
- **Layout.** Usually 1 line per test. Checkers compare tokens, so a trailing space is fine; a missing number is not.

> **Note:** "Absolute or relative error at most 10^-6" means: print enough digits after the point, for example 9.
