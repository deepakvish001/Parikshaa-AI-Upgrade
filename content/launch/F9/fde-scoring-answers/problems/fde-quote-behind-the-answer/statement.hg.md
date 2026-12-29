Ek recruitment desk builders ko site engineers bhejta hai. Client poochhta hai "Kya usne team lead ki hai?", aur AI resume se jawab deta hai aur page ke saath ek quote dikhata hai. Ek baar jawab "yes" sahi tha, par quote uske referee ke baare mein tha. "Agar mera client wo line padh le, to hamari kisi baat par bharosa nahi karega," desk chalane wale Yusuf kehte hain.

**`check_quotes(pages, questions)` likho.** `pages` resume hai, texts ki list, pehle page 1. Har question ek dict hai jisme:

- `id`.
- `key`: `answer`, ek text, aur `pages`, un pages ke numbers jahan ye baat sach mein likhi hai.
- `reply`: `answer`, `quote` (text ya `None`) aur `page` (number ya `None`).

Texts ko chhote letters mein milao, jahan spaces, tabs ya line breaks hon wahan ek space, aur kinaaron par koi nahi. Quote page par **likha hai** jab uske words wahan ek ke baad ek **poore words** ki tarah hon: `a team of 1` is mein nahi likha hai: `a team of 12 people`. Word wo hai jo spaces ke beech hai; nishaan usi ka hissa hain.

Har question ko in mein se pehla do jo sach ho:

1. `wrong answer`: dono answers alag hain.
2. `no quote`: quote `None` hai ya us mein 3 se kam words hain.
3. `made up`: quote resume ke kisi page par nahi likha.
4. `wrong place`: wo sirf un pages par likha hai jo `key` ke `pages` mein nahi hain.
5. `wrong page number`: wo `key` ke kisi page par likha hai, par us page par nahi jo reply batata hai, ya wo page `key` mein nahi hai.
6. `good`: baaki sab.

Ek dict return karo jisme `verdicts` ho, har id se **text ke roop mein** uske verdict tak, `answers_right`, sahi answer wale questions ki ginti, aur `can_be_shown`, `good` walon ki ginti.
