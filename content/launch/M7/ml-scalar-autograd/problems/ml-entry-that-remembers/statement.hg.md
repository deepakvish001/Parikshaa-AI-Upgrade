Accounts book mein akela total kam kaam ka hota hai: ye bhi pata hona chahiye ki wo kin lines se bana. Yahan tum aisi hi aadat wala number banaoge. Ye ek chhote engine ka pehla hissa hai jo aage chalkar slope khud nikalta hai.

Ek `Entry` teen cheezein rakhti hai:

- `value`: number, ek float
- `parents`: un entries ka tuple jinse ye bani, haath se likhe number ke liye khaali
- `how`: ek shabd, `"leaf"`, `"add"` ya `"mul"`

**Class `Entry` aur function `written_out(entry)` poora karo.**

- `a + b` aur `a * b` ek **nayi** `Entry` banate hain. Uske `parents` wahi entries `a` aur `b` hain, left wali pehle, copy nahi. Ek entry do baar lage, jaise `a * a` mein, to wo `parents` mein do baar aati hai. `a` aur `b` nahi badalte.
- Right side par seedha number bhi ho sakta hai, jaise `a + 2.5`. Pehle use leaf `Entry` banao, phir hamesha ki tarah aage badho.
- `written_out(entry)` poora hisaab text mein return karta hai. Leaf matlab uski value, `"%g"` se likhi hui. Baaki sab `(left + right)` ya `(left * right)` hain, hamesha brackets ke saath aur sign ke dono taraf ek space ke saath.

Tumhare code ke aas paas ka program ek **tape** chalata hai: har line par ek operation, ginti 0 se. Aakhri entry ke liye wo value, shabd `how`, uske peeche ki alag alag entries ki ginti (khud ko milakar), aur likha hua text print karta hai.
