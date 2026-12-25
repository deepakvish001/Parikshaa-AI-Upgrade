A school is split into houses. After a test, each student has a house and a grade. The principal wants to see, **inside each house**, what percent of its students got each grade.

**Write `grade_shares(results, scale)`.** `results` is a DataFrame with one row per student and the columns `house` and `grade`. `scale` is a list of grade names. Return a DataFrame whose index holds the houses in alphabetical order, whose columns are the grades of `scale` in that order, and whose cells are percents from 0 to 100.

A grade of the scale that nobody got still has its column, with `0`. The percents of one house add up to 100.
