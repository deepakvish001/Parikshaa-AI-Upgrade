## Problem

**Decide whether the judge may mark notes alone, by holding it against the agreement between the recruiters.**

```text
Input
1
{"margin": 5, "least": 3, "notes": [{"people": {"Asha": "pass", "Binu": "pass", "Chitra": "pass"}, "judge": "pass"}, {"people": {"Asha": "pass", "Binu": "fail", "Chitra": "fail"}, "judge": "fail"}, {"people": {"Asha": "fail", "Binu": "fail", "Chitra": "fail"}, "judge": "fail"}, {"people": {"Asha": "pass", "Binu": "pass", "Chitra": "fail"}, "judge": "fail"}]}

Output
{"harsh": 1, "judge": 75, "lenient": 0, "one_word": 50, "people": 67, "used": 4, "verdict": "can stand in"}
```

The recruiters agree in 67 percent of their pairs and the judge agrees with them in 75, so it is no worse than one more colleague.

## Understand The Problem

- `people` is the ceiling that one can fairly ask of a judge.
- `one_word` is the floor: a judge that only says pass can look very good when nearly all notes are fine.
- `lenient` and `harsh` say in which direction to mend the judge's prompt.

> **Note:** Two people disagreeing is news too. If `people` is low, the rubric is unclear, and that should be mended before the judge.

## Coming Up With The Solution

### Example 1: a week in which almost everything passes

Ten notes, two people each, 19 of 20 marks are pass, and the judge always says pass. The judge has 95, the people 90 and one word 95. It beats the people and has still learned nothing.

**Why this example?** It shows why the comparison with the people alone is not enough.

### Brute force

Write out all pairs, person with person and judge with person, and count the equal ones. For six people a note gives 15 rows and 6 rows, which is a lot of paper for two small counts.

### Optimal

On each used note count `p` and `f`. Equal pairs are `p(p-1)/2 + f(f-1)/2`, the judge's hits are `p` or `f`, and the majority is a comparison with `n/2`. Add them up, build three fractions, and only then decide.

## Writing The Solution

Read the input, call `judge_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(notes · people) and the extra space is O(1).

Common mistake: Comparing the judge with the majority but the people with each other. The majority hides single slips, so the two numbers do not measure the same thing.

**Same notes, same kind of pairs, exact values: then the two numbers may be compared.**
