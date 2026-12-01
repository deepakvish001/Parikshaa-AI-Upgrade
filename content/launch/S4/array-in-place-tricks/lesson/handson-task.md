Asha's cycle stand gives out tokens numbered 1 to `n`. At night, `n` tokens come back. One number came back twice, and so one number is missing. Find both.

Read `n` on the first line (2 ≤ n ≤ 10^5). Then read the `n` token numbers, each from 1 to `n`, in **any order**. Exactly 1 number appears twice, and exactly 1 number does not appear. Print 2 numbers: the one that appears twice, then the missing one.

Try to use O(1) extra memory: change the token array in place, with a few variables. The judge cannot see your memory, so it checks only the answers. Do it anyway: this is what an interviewer asks for.

Watch 3 things: compute the seat before you swap, a seat may already hold a copy, and the missing number may be `n` itself.

For `6` tokens `4 1 6 2 6 5`, number 6 came back twice and 3 is missing, so print `6 3`. For `2` tokens `2 2`, print `2 1`.
