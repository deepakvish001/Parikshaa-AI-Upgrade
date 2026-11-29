The board exams are on, and the invigilator of an exam hall in Patna gets a **seating map**. The hall has `r` rows of desks, and every row has `c` seats. On the map, `S` is a seat with a student and `.` is an empty seat.

Two students are a **cheating risk** if they sit **side by side in the same row**: seat `j` and seat `j + 1` of one row are both taken. A student in front of or behind another student is not a risk, because the invigilator can see that.

Three students in a row, `SSS`, make **2 pairs**: seats 1 and 2, and seats 2 and 3.

**Print the total number of risky pairs in the hall, and the row that has the most of them.**

Rows are numbered from 1, from the top of the map. If several rows have the same largest number of pairs, print the **first** of them. If the hall has no risky pair at all, every row has 0 pairs, so the answer row is `1`.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
