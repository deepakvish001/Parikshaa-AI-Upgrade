Ideas dono languages me same hain. 4 cheezein alag hain.

| topic | C++ | Java |
|---|---|---|
| checks jo sirf ghar par chalte hain | `#ifdef LOCAL ... #endif`, `-DLOCAL` ke saath compile | `assert selfTest();`, `java -ea Main` ke saath chalao |
| judge par `assert` | on jab tak `NDEBUG` define na ho: fail hone wala assert run ko crash karta hai | off jab tak `-ea` na diya jaaye: ye skip hota hai |
| lamba jawab print karna | ek `string` banao ya `'\n'` use karo, har number par `endl` kabhi nahi | 1 `StringBuilder` (ya ek `PrintWriter`), ek baar print |
| apne liye messages | `cerr`, jawab se alag | `System.err` |

**`assert` dono me same nahi hai.** C++ me, jo `assert` tumne `#ifdef LOCAL` ke bahar chhoda, wo judge par bhi chalta hai. Agar wo fail hota hai, run runtime error ke saath crash hota hai. Agar wo ek dheema self-test bulata hai, to tumhari time limit kha jaata hai. Java me ulta trap intezaar karta hai: tum `java Main` chalaate ho, asserts skip ho jaate hain, aur tum maan lete ho ki self-test pass hua. Hamesha check karo ki "all ok" line sach me print hui.

**Output ka size.** Constructions bahut print karti hain: 1 test me 2 · 10^5 numbers aam baat hai. C++ me `endl` har baar output flush karta hai aur seconds kha sakta hai; `'\n'` nahi. Java me har number par `System.out.println` dheema hai. Ek `StringBuilder` me jodo aur aakhir me ek baar print karo, jaise is lesson ka har program karta hai.

**64-bit values.** Construction ke sums tezi se badhte hain: 10^9 ke paas ki 10^5 values ka sum 10^14 hota hai. Sums ke liye, aur checker ke andar ke sum ya product ke liye, C++ me `long long` aur Java me `long` use karo. Udaharan 2 ye apne 10^12 ke paas ke x aur s ke liye karta hai, aur udaharan 1 product ko jaldi rok deta hai, jaise hi wo sum se aage nikle.

**1 se jagahein.** Statements jagahon ko 1 se number karte hain, aur dono languages 0 se store karti hain. To p[i] ≠ i ka check `a[i]` ko `i + 1` se compare karta hai, jaise `okShifted` karta hai. Ye shift 1 jagah rakho, checker me, taaki bug 3 jagah na chhup sake.
