**Bag** aise likha jaata hai: `(`, uska apna wazan `w` (`1` se `1000` tak), phir isi tarah likhe zero ya zyada andar ke bags, aur `)`. `(3(4)(2(1)))` me `3` wazan wale bag me `4` aur `2` wale bags hain, aur `2` ke andar `1`.

Sabse bahar wala bag **depth** `1` par hai, uske seedhe andar wale `2` par, aur aage. Depth `d` par `w` wazan wale bag ka pay `w × d` hai. **`t` lines me se har ek ke saare bags ka kul pay print karo.** Example me `3 × 1 + 4 × 2 + 2 × 2 + 1 × 3 = 18`.

Recursive function `parseBag(s, pos, depth)` likho (Python aur C me: `parse_bag`) jo `s[pos]` (opening bracket) se shuru bag padhe aur uska kul pay (andar walon samet) aur closing bracket ke theek baad ki position de. C++ me position reference se do (`int& pos`); Java aur C me shared `pos`. Har andar wali call theek ek poora andar ka bag padhti hai.

Total `2147483647` paar kar sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).
