You wrote a fast solution. It passes the 2 or 3 sample tests. You submit, and the judge says **Wrong Answer on test 7**. The judge does not show test 7. You read your code again and it looks right. This is the most common way to lose time in a contest. In the online round of a placement test it is worse, because you often see only how many tests passed.

A **stress test** finds that hidden test for you. You write 3 small programs:

- a **brute force**: slow, but so simple that you trust it;
- your **fast** solution: the one you want to submit;
- a **generator**: it prints 1 small random input, made from a **seed**.

Then a **compare loop** runs both solutions on thousands of generated inputs. It stops at the first input where the 2 outputs differ and prints it. That input is tiny, so you can check it by hand in a minute, and it points straight at the bug.

You have met parts of this before. In S3, step 4 of the problem-solving method said "stress test the fast version against the brute force", and the local setup chapter taught you to compile, run with `< in.txt` and compare outputs with `diff`. This chapter turns those pieces into a habit that takes about 5 minutes to set up, even in the middle of a contest.

**Where it shows up:**

- **Contests:** after a WA that you cannot explain in 2 minutes, and before you submit a greedy idea you are not sure of.
- **ICPC:** 1 teammate writes the brute and the generator while another reads the code. 3 people, 1 computer: the stress test uses the computer well.
- **Interviews:** "I would test this against a brute force on small random inputs" is a strong thing to say, and it shows you know your idea can be wrong.
- **This stage:** each of the 10 problems after this lesson has a tempting fast idea that passes the samples and fails a hidden test. Each editorial shows the stress test that catches it.
