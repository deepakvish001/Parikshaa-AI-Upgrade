Every class teacher sends a report table with their own headings. The office makes them alike in two steps:

1. **Rename** columns by a list of pairs `old new`. All pairs act at the same moment, so two columns can even swap names. A pair whose `old` column is not in the table does nothing.
2. After that, **drop** every column whose name is in the drop list. The drop list uses the **new** names. A name that is not in the table is ignored.

**Write the function `tidy(df, renames, drops)`**, where `renames` is a dictionary from old name to new name and `drops` is a list of names. It returns the cleaned table. The order of the remaining columns and rows stays.
