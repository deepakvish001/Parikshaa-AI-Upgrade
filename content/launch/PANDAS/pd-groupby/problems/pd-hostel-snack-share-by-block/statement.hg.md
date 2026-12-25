Night canteen har kharid ki ek row likhta hai: block, student aur diye gaye rupees. Ek student kai baar aa sakta hai. Do blocks mein same naam ka matlab **do alag students** hai.

Block ke har student ka **share** hai `100 * part / whole`, jahan `part` us block mein us student ke rupees hain aur `whole` poore block ke rupees. Agar poore block ne `0` rupees diye, to usme har share `0` hai.

**Function `block_share(df)` likho.** `df` mein columns `block` (text), `student` (text) aur `rupees` (int) hain. Ek DataFrame return karo jisme columns `block`, `student` aur `share` (float) hon, **block ke har student ki ek row**, pehle `block` se aur phir `student` se alphabetical order mein sorted.

Function ke aas paas ka program likha hua hai. Wo har row ko `block student share` print karta hai, share `"%.2f"` format mein.
