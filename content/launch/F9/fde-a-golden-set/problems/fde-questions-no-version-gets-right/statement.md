Score every test run in two groups: the core questions, and the hard ones that keep failing.

A crop advice line tests each new version of its AI helper on the same questions. Some are right in no version and pull every score down. Throwing them out would hide a real weakness, so they are counted **apart**.

**Write `score_runs(runs, out_after, back_after)`.** `runs` are the test runs, oldest first. Each is a dict from a question's id to `true` (answered well) or `false`. A run need not ask every question.

1. A question starts in the **core** group.
2. A core question that fails `out_after` times in a row moves to the **hard** group.
3. A hard question that passes `back_after` times in a row moves back to core.
4. A run that does not ask a question changes nothing for it: it neither breaks a row nor makes it longer.
5. A run is counted with the groups **as they were before that run**. Only then are questions moved.

**Return** a dict with:

- `runs`: one entry `{"core": [passed, asked], "hard": [passed, asked]}` for each run;
- `hard`: the ids in the hard group after the last run, in alphabetical order.
