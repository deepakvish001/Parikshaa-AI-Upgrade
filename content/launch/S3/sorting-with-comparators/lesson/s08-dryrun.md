To see what a comparator does inside a sort, we run our own **insertion sort** on 5 records, with `before(a, b)` meaning "a has a higher score". Each record in turn is taken out as the `key` and moved left past every record it must come before. The program prints every comparison and the array after each insert.

| Record | asha | ben | chen | dev | ela |
|---|---|---|---|---|---|
| Score | 70 | 85 | 70 | 90 | 85 |

chen meets asha with the same 70: `before` says false, so chen stops behind her. ela meets ben with the same 85 and stops behind him. Because a tie never moves a record, this insertion sort is **stable**: asha stays ahead of chen and ben ahead of ela, as in the input.

The sort makes 8 comparisons for 5 records. Insertion sort is O(n²) in the worst case, so libraries use it only for small parts.
