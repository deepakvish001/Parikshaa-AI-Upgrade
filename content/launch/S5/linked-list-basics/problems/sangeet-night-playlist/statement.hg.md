Priya didi ki sangeet night par unka cousin Aarav music chalata hai. Uski playlist gaanon ki ek chain hai: har gaana sirf itna jaanta hai ki uske baad kaun sa gaana aata hai. Ek gaana **current gaana** hai. Shuru me wo pehla gaana hai.

Mehmaan Aarav ke paas farmaishein lekar aate rehte hain, to wo `q` commands type karta hai:

- `add x`: gaana `x` ko **current gaane ke theek baad** rakho. Current gaana nahi badalta. Agar playlist khaali hai, to `x` akela gaana aur current gaana ban jaata hai.
- `del`: current gaana hatao. Uske baad wala gaana current gaana banta hai. Agar hataya gaya gaana **aakhri** tha, to **pehla** gaana current gaana banta hai.
- `next`: current ke baad wala gaana current gaana banta hai. Aakhri gaane se ye wapas pehle gaane par jaata hai.
- `first`: pehla gaana current gaana banta hai.

Agar playlist khaali hai, to `del`, `next` aur `first` kuch nahi karte.

**Har command ke baad current gaana print karo (ya `0` agar playlist khaali hai). End me poori playlist pehle gaane se print karo, ya `EMPTY` agar koi gaana nahi bacha.**

Chaar functions likho jo ek playlist ko badalte hain: `addAfter(x)`, `deleteCurrent()`, `moveNext()` aur `goFirst()` (Python aur C me: `add_after`, `delete_current`, `move_next`, `go_first`). **Har ek ko `O(1)` time lena chahiye**: playlist me `10^5` gaane ho sakte hain aur `5 · 10^4` tak commands hain. Tum pointers ya references ke saath asli nodes bana sakte ho, ya nodes ko arrays (ek array pool) me rakh sakte ho, jahan ek index pointer ka kaam karta hai aur `-1` `nullptr` / `null` ka.

> **Note:** Ek gaane ka number playlist me ek se zyada baar aa sakta hai. Same number wale do gaane phir bhi do alag nodes hain, aur `del` sirf current wale ko hatata hai.
