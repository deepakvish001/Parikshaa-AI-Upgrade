Class 9-B me `n` students hain jinke roll numbers `1` se `n` tak hain. Sports-day ki ginti ke liye har student ek dabbe me apne roll number ki parchi daalta hai. Monitor Tanvi dabba kholti hai to use `n + 1` parchiyan milti hain. Kisi ne mazaak kiya hai: **theek ek roll number** do ya zyada parchiyon par likha hai. Isliye kuch doosre roll numbers gayab ho sakte hain, par koi aur number do baar nahi aata.

Parchiyan ek line me staple hain, to Tanvi unhe `a[1], a[2], …, a[n + 1]` ki tarah padhti hai. Wo unhe khol nahi sakti ya kram nahi badal sakti, aur uske paas sirf ek pencil aur notebook ka kona hai: kuch numbers ki jagah, `n` ticks ki list ki nahi.

**Har dabbe ke liye wo roll number print karo jo ek se zyada baar aata hai.**

Function `findRepeat(a, n)` likho (Python aur C me: `find_repeat`) jo use lautaye.

Ye raha wo idea jo ye chapter deta hai. Parchi `i` ko parchi `i` se parchi `a[i]` tak ek **arrow** ki tarah padho. Tab har parchi kisi doosri parchi ki taraf point karti hai, bilkul linked list ke `nxt` ki tarah, aur kisi parchi se arrows follow karne par ek chain milti hai jo ek loop me khatam honi hi chahiye. Ek hi roll number wali do alag parchiyan **ek hi** parchi ki taraf point karti hain. Iska use karo.

Yaad rakhne ke niyam:

- Array mat badlo, aur sirf `O(1)` extra memory use karo. Hamara judge ye do niyam check nahi kar sakta, to ye tumhari imaandaari par hain; editorial dikhata hai ki ye kyun maayne rakhte hain.
- Har parchi par `1` se `n` tak ka number hai, to koi parchi parchi `n + 1` ki taraf point nahi karti.
- Dohraya hua number kai baar aa sakta hai, sirf do baar nahi.
