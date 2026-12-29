Jaancho ki har AI jawab sahi hai ya nahi, aur uska quote resume ke sahi page par likha hai ya nahi.

Ek recruitment desk clients ko jawab ke saath quote aur uska page dikhata hai. Ek baar jawab sahi tha, par quote candidate ke referee ke baare mein tha.

**`check_quotes(pages, questions)` likho.** `pages` resume hai, texts ki list, pehle page 1. Har question ek dict hai jisme:

- `id`.
- `key`: `answer`, ek text, aur `pages`, un pages ke numbers jahan ye baat sach mein likhi hai.
- `reply`: `answer`, `quote` (text ya `None`) aur `page` (number ya `None`).

Saare texts chhote letters mein milao, spaces, tabs ya line breaks ki jagah ek space, aur kinaaron par koi nahi. Quote page par **likha hai** jab uske words wahan ek ke baad ek **poore words** ki tarah hon: `a team of 1` is mein nahi likha hai: `a team of 12 people`. Word wo hai jo spaces ke beech hai, nishaan samet.

Har question ko in mein se pehla do jo sach ho:

1. `wrong answer`: dono answers alag hain.
2. `no quote`: quote `None` hai ya us mein 3 se kam words hain.
3. `made up`: quote kisi page par nahi likha.
4. `wrong place`: wo sirf un pages par likha hai jo `key` ke `pages` mein nahi hain.
5. `wrong page number`: wo `key` ke kisi page par likha hai, par reply ke bataye page par nahi, ya wo page `key` mein nahi hai.
6. `good`: baaki sab.

**Ek dict return karo** jisme `verdicts` ho, har id se **text ke roop mein** uske verdict tak, `answers_right`, sahi answers ki ginti, aur `can_be_shown`, `good` walon ki ginti.
