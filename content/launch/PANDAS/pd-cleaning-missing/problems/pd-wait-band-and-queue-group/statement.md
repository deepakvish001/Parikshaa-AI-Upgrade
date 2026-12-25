A hospital notes how many minutes each patient waited. The head nurse wants two labels for every patient.

1. A **word** by fixed limits `a < b`: a wait below `a` is `short`, a wait from `a` up to but below `b` is `medium`, and a wait of `b` or more is `long`.
2. A **group number** from `1` to `k`: line the patients up from the smallest wait to the largest (equal waits: the one higher in the list comes first) and cut the line into `k` groups of **equal size**. The first group is `1`. The number of patients is always a multiple of `k`.

**Write the function `label_waits(wait, a, b, k)`.** `wait` is a Series of whole numbers. Return two lists, in the order of the input: the words, and the group numbers as whole numbers.
