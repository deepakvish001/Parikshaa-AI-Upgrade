`n` gaon hain. Har `i ≥ 2` ke liye ek sadak gaon `i` ko ek purane gaon `par[i]` se jodti hai, jiska number chhota hai, to gaon ek tree banate hain.

Kam se kam ek gaon chuno, aise ki chune hue gaon sirf unke beech ki sadkon se **connected** hon.

- Chuna hua gaon `i` roz `crates[i]` crate laata hai aur uska kharcha roz `staff[i]` rupaye hai.
- Do chune hue gaon ke beech ki har sadak ka kharcha lagta hai: `par[i]` se `i` wali sadak ka roz `road[i]` rupaye.
- Ek fixed fee `fee` rupaye roz lagti hai, size kuch bhi ho.

**Total crates bhaag total roz ka kharcha zyada se zyada kitna ho sakta hai, batao.** Jawab lowest terms me fraction `p q` ki tarah do. Agar har gaon 0 crate laata hai, to jawab `0 1` hai.

Function `bestCooperative(n, fee, crates, staff, par, road)` likho (Python aur C me: `best_cooperative`) jo `p` aur `q` lautaye.
