Chhote autograd engine ka pehla hissa banao: aisa number jo yaad rakhe ki wo kisse bana.

`Entry` mein hota hai:

- `value`: number, float
- `parents`: un entries ka tuple jinse wo bana, haath se likhe number ke liye khaali
- `how`: ek word, `"leaf"`, `"add"` ya `"mul"`

**Class `Entry` aur function `written_out(entry)` poora karo.**

- `a + b` aur `a * b` ek **naya** `Entry` banate hain. Uske `parents` wahi entries `a` aur `b` hain, left wala pehle, copies nahi. `a * a` mein entry `parents` mein do baar hoti hai. `a` aur `b` nahi badalte.
- Right side plain number bhi ho sakta hai, jaise `a + 2.5`. Pehle use leaf `Entry` banao, phir aam tarah chalo.
- `written_out(entry)` poori calculation text mein return karta hai. Leaf uski value hai `"%g"` se likhi hui. Baaki sab `(left + right)` ya `(left * right)` hai, hamesha brackets ke saath aur sign ke dono taraf ek space.

Tumhare code ke aas paas ka program ek **tape** chalata hai: har line par ek operation, 0 se numbered. Aakhri entry ke liye wo value, word `how`, uske peeche ki alag entries ki ginti (khud ko milakar) aur likha hua text print karta hai.
