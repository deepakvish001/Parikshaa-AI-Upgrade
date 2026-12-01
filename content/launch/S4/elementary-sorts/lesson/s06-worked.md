Worked examples 1 to 3 are in the sections on each sort. Here they stand side by side with **worked example 4**, which reads its input, so you can try your own records.

| example | question | what it shows |
|---|---|---|
| 1: Ranchi batters | rank by runs, highest first | selection makes 15 comparisons on any 6 items; swaps 3 or 0 |
| 2: Howrah coaches | sort by neighbour swaps | early stop: 1 pass if sorted; the turtle still takes 5 |
| 3: Mysuru books | put books back in order | shifts = inversions every time; comparisons ≤ shifts + 5 |
| 4: Kota tuition list | sort records, keep ties in order | selection breaks ties; bubble and insertion keep them |

**Worked example 4.** A tuition teacher in Kota lists her students by marks, lowest first, so she sees who needs help first. Students with equal marks should stay in sign-up order. The input is n, then n lines with a name and marks. The program gives each record its input position `order`, makes 3 copies, sorts 1 copy with each sort, and prints the 3 results. A result is stable if every 2 neighbours with equal marks have their `order` values rising.

The sample has 6 students: Asha 72, Bilal 72, Chitra 58, Dev 65, Esha 81, Farid 65. All 3 sorts put the marks in order. But selection sort prints Bilal before Asha. In pass 1, it swapped Chitra, the smallest, with Asha, and Asha jumped behind Bilal. Later passes moved her again, but never back in front of him. Bubble and insertion sort print Asha first, as in the input.

Try your own: 3 students with equal marks and 1 lower mark at the end, or every student with the same marks. When are all 3 results stable?

> **Note:** In C++ `swap(a[i], a[m])` swaps 2 whole `Rec` values. In Java the array holds references to `Rec` objects, so the 3-line swap with a temp variable moves only the references, never the objects themselves. `a.clone()` copies the array of references, which is enough here because no sort changes a record.
