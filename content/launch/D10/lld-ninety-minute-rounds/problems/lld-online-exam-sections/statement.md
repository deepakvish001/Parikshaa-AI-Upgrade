**Write the classes `ChoiceQuestion`, `RangeQuestion` and `Exam`**, which run an online exam in timed sections and give the results.

Two interfaces are given. `Clock` has `now()`, the present minute. `Question` has `check(answer)`, the marks for an answer; it may be negative.

- `ChoiceQuestion(right, marks, penalty)`: `marks` for the answer `right`, `-penalty` for any other.
- `RangeQuestion(low, high, marks)`: `marks` when the answer is made only of digits and lies from `low` to `high`, otherwise `0`.

The program also has a kind of question that you do not know.

`Exam(clock)` has these methods. Those marked (b) return true, or false when refused, and then nothing changes.

- `addSection(name, minutes)` (b): sections come in the order of adding. Refused for a used name, or once any student has started.
- `addQuestion(section, id, question)` (b): refused for an unknown section, an `id` used anywhere in the exam, or once any student has started.
- `start(student)` (b): the first section opens for this student now. Refused if the student has started before, or there is no section.
- `answer(student, id, text)` (b): keeps the answer, in place of an earlier one. Refused unless the question is in the section open for this student now.
- `next(student)` (b): leaves the open section for good; the next one opens now, with its full time. After the last section the student is finished. Refused if no section is open.
- `replaceQuestion(id, question)` (b): puts a corrected question in place of the old one, at any time. **All results, old ones too, follow the new question**; the kept answers stay. Refused for an unknown `id`.
- `openSection(student)`: the name of the open section, `done` when finished, `absent` when never started.
- `minutesLeft(student)`: minutes left in the open section, or `0`.
- `report(student)`: the marks of each section in order, then their total. A section below 0 counts as 0; a question without an answer gives 0. The list is empty until the student is finished.
- `ranking()`: the names of the finished students, highest total first. Equal totals: who finished at an earlier minute, then alphabetical.

A section opened at minute `t` is open before minute `t + minutes`. At exactly that minute the next section opens **by itself**, even if the student does nothing; after the last one the student finishes at that minute.

In Python: `add_section`, `add_question`, `replace_question`, `open_section`, `minutes_left`.
