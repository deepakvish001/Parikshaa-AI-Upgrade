An exam has `n` questions, each with options `A`, `B`, `C` and `D`. A student filled an answer sheet with `n` rows. Row `i` holds one letter, or `.` if it is blank. Normally row `i` answers question `i`.

A right answer gives **3 marks**, a wrong letter gives **-1 mark**, and a blank gives **0 marks**.

The student says that the sheet may have slipped. The examiner may, **at most once**, pick one row and strike it out. Every row below it then moves up by one place, and question `n` is left blank. Rows above it do not change.

**Find the highest total the student can get.**

Write the function `bestScore(n, key, sheet)` (in Python and C: `best_score`), where `key` holds the right options.
