`string-patterns` me tumne jawab ke liye nayi string banayi thi. Interviewers aksar 1 niyam jodte hain: **in place karo**, O(1) extra space ke saath. 2 pointers ise mumkin banate hain: ek **read** pointer r jo har character ko ek baar dekhta hai, aur ek **write** pointer w jo batata hai ki agla rakha jaane wala character kahan jaayega. Niyam jo ise safe rakhta hai: **w kabhi r se aage nahi jaata**, to tum kabhi aisa character nahi mitate jo abhi padha nahi.

**Spaces nichodo.** Har r ke liye, agar `s[r]` space nahi hai to use `s[w]` me copy karo. Space ke liye 1 space tabhi likho jab w > 0 ho aur aakhri likha character space na ho. Aakhir me 1 peechhe wala space hatao. "  bus  stop " "bus stop" ban jaata hai.

**Shabdon ka order ulta karo.** Nichodne ke baad poori string ulti karo, phir har shabd ko waapas ulta karo:

| kadam | text |
|---|---|
| nichoda hua | `bus stop near` |
| poori string ulti | `raen pots sub` |
| har shabd waapas ulta | `near stop bus` |

Har character 2 baar swap hota hai, to ye O(n) time aur O(1) extra space hai.

**Runs compress karo.** Same character ke har run ke liye character likho, phir uska count agar count 1 se zyada ho: "aaab" "a3b" ban jaata hai. In place ye safe hai kyunki k ≥ 2 characters ke run ko 1 + (k ke digits) jagah chahiye, aur wo kabhi k se zyada nahi hota. Run "cccccccccccc" me 12 characters hain aur use 3 jagah chahiye: `c12`. To w hamesha r ki pahunchi jagah par ya usse peechhe rehta hai.

Yahi 2-pointer idea characters hatata bhi hai ("har digit hatao"), aur ye wahi tool hai jo tumne `array-in-place-tricks` me arrays ke liye use kiya.

**Yahan C++ aur Java alag hain.** C++ `string` mutable hai: `s[w]` badlo, phir `s.resize(w)`. Java `String` immutable hai: `s.charAt(i)` padhta hai par kuch likhta nahi. Use ek baar `char[]` me copy karo, array par kaam karo, aur jawab `new String(a, 0, w)` se banao.

**Hal kiya udaharan 4** agle section me Bhopal bus stand ke board ki lines par, input se padhkar, dono kaam chalata hai.
