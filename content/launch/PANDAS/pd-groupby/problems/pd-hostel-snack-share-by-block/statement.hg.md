**Function `block_share(df)` likho.** `df` me columns `block` (text), `student` (text) aur `rupees` (int) hain, har kharid ki ek row. Columns `block`, `student` aur `share` (float) wala DataFrame return karo, **block ke har student ki ek row**, pehle `block` phir `student` se alphabetical order me sorted.

**Share** `100 * part / whole` hai, jahan `part` us block me us student ke rupees aur `whole` poore block ke rupees hain. Poore block ne `0` rupees diye hon to usme har share `0`.

Ek student kai baar aa sakta hai. Do blocks me same naam matlab **do alag students**.

Function ke aas paas ka program likha hua hai. Wo har row ko `block student share` print karta hai, share `"%.2f"` format me.
