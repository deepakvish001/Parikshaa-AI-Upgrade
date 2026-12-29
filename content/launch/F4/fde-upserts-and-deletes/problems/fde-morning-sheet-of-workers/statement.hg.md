**`apply_sheet(table, sheet)` likho**: subah ki sheet ke workers hamari table mein laao.

Ek staffing agency ke do office ek hi sheet bhejte hain. Shifts aur payments worker ko **hamare** `id` se pehchante hain. Kal ke import ne ek packer ko naya `id` de diya, aur uski saari shifts gayab ho gayi.

- `table`: dicts ki list, jinmein `id`, `branch`, `code`, `name` aur `phone` hain.
- `sheet`: dicts ki list, yahi fields, bas `id` nahi.

Har office apne workers ko khud number deta hai, isliye worker ki pehchan **`branch` aur `code` dono milkar** hai.

Sheet mein upar se neeche chalo. Har row ko table ki us waqt ki haalat se milao, kyunki ek worker sheet mein do baar aa sakta hai:

- **table mein nahi hai**: nayi row jodo. Uska `id` **table ka sabse bada `id` plus 1** hai (khaali table mein `1`);
- **hai, par `name` ya `phone` alag hai**: usi row mein badlo aur `id` wahi rakho;
- **hai, kuch alag nahi**: row ko mat chhedo.

`table` ko hi badlo. **Sheet ki rows ki teen ginti wala dict return karo**: `added`, `changed` aur `same`.
