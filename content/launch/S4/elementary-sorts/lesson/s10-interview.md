In interviews these sorts come up in 3 ways. You are asked to write 1 of them on a whiteboard, with clean bounds. You are asked about its properties: best and worst case, stability, number of swaps. Or you are asked for a number that a sort makes: "how many adjacent swaps sort this list?", which is the number of inversions. In contests, the same counts hide inside story problems: the fewest swaps of neighbours, the moves of a person in a queue, the passes of a process that pushes big values right.

What interviewers listen for:

- You state the loop's promise: "after pass i, the first i + 1 places are final" for selection, "the last i places are final" for bubble, "the first i places are sorted" for insertion.
- You know the best case of each and why: early stop for bubble, 0 shifts for insertion, none for selection.
- You can say why each sort is or is not stable, with a 3-item example.
- You link swaps and shifts to inversions, and use 64-bit counts.
- You know when to use which one, and that for large n the library sort is the right answer.

Read the 4 questions below and answer each one aloud before you open its answer.
