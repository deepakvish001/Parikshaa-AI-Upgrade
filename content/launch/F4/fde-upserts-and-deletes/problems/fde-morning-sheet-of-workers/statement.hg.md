Ek staffing agency warehouses mein packers bhejti hai. Uske do office hain, aur har subah dono milkar workers ki ek sheet bhejte hain. Hamara app unhe ek table mein rakhta hai, jahan shifts aur payments worker ko **hamare** `id` se pehchante hain. Kal ke import ne ek packer ko naya `id` de diya, aur uski saari shifts screen se gayab ho gayi.

**`apply_sheet(table, sheet)` likho.** Dono dicts ki lists hain:

- `table` ki row mein `id`, `branch`, `code`, `name` aur `phone` hain;
- `sheet` ki row mein yahi fields hain, bas `id` nahi.

Har office apne workers ko khud number deta hai, isliye worker ki pehchan **`branch` aur `code` dono milkar** hai. Sheet mein upar se neeche chalo, aur har row ko table ki us waqt ki haalat se milao:

- worker table mein nahi hai: nayi row jodo, jiska `id` **table ka sabse bada `id` plus 1** ho (table khaali ho to `1`);
- worker hai aur `name` ya `phone` alag hai: usi row mein badlo, aur `id` wahi rakho;
- worker hai aur kuch alag nahi: row ko mat chhedo.

`table` ko hi badlo. Ek dict return karo jismein sheet ki rows ki teen ginti hon: `added`, `changed` aur `same`. Ek hi worker sheet mein do baar aa sakta hai.
