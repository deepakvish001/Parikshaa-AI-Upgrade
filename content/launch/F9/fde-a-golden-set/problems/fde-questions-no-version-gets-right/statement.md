A crop advice line tests every new version of its AI helper on the same questions. Some need a photo or a soil report, and no version gets them right. They pull every score down, and the team has stopped looking at the number. Throwing them out would hide a real weakness. So they are to be counted **apart**.

**Write `score_runs(runs, out_after, back_after)`.** `runs` are the test runs, oldest first. Each is a dict from a question's id to `true` (answered well) or `false`. A run need not ask every question.

- A question starts in the **core** group.
- A core question that fails `out_after` times in a row moves to the **hard** group.
- A hard question that passes `back_after` times in a row moves back to core.
- A run that does not ask a question changes nothing for it: it neither breaks a row nor makes it longer.

A run is counted with the groups **as they were before that run**, and only then are questions moved. Otherwise a question would leave the core in the very run in which it fails, and the core score would rise because the helper got worse.

Return a dict with `runs`, one entry `{"core": [passed, asked], "hard": [passed, asked]}` for each run, and `hard`, the ids in the hard group after the last run in alphabetical order.
