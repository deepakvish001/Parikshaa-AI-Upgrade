**Find the highest total the student can get.** Write the function `bestScore(n, key, sheet)` (in Python and C: `best_score`), where `key` holds the right options.

An exam has `n` questions with options `A`, `B`, `C` and `D`. The answer sheet has `n` rows; row `i` holds one letter, or `.` if blank, and normally answers question `i`. A right answer gives **3 marks**, a wrong letter **-1 mark**, and a blank **0 marks**.

**At most once**, you may strike out one row. Every row below it moves up by one place, and question `n` is left blank. Rows above it do not change.
