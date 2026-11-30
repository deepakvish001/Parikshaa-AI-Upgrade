Itarsi Junction ke parcel office me bags aksar doosre bags ke andar safar karte hain. Clerk Meena har parcel ko brackets aur numbers ki ek line ki tarah likhti hai. Ek **bag** aise likha jaata hai:

- ek khulta bracket `(`,
- uska apna weight `w`, `1` se `1000` tak ka ek poora number,
- zero ya zyada andar ke bags, har ek isi tarah likha hua,
- ek band bracket `)`.

Jaise, `(3(4)(2(1)))` weight `3` ka ek bag hai jiske andar do bags hain: weight `4` ka ek bag, aur weight `2` ka ek bag jiske andar weight `1` ka bag hai.

Sabse bahar wala bag **depth** `1` par hai, uske seedhe andar ke bags depth `2` par, unke andar ke bags depth `3` par, aur aage aise hi. Porters ko har bag ke paise milte hain: depth `d` par weight `w` ka bag `w × d` deta hai, kyunki gehre bags nikaalna mushkil hai.

**Har line ke liye usme ke saare bags ka kul pay print karo.** Example me pay `3 × 1 + 4 × 2 + 2 × 2 + 1 × 3 = 18` hai.

Ek recursive function `parseBag(s, pos, depth)` likho (Python aur C me: `parse_bag`). Ye `s[pos]` se shuru hone wala bag padhta hai, jo ek khulta bracket hai, aur us bag aur uske andar ki har cheez ka kul pay, aur uske band bracket ke theek baad ki position wapas deta hai. C++ me position reference se jaati hai (`int& pos`); Java aur C me ye ek shared variable `pos` hai jise function aage badhata hai. Andar ki calls par bharosa karo: har ek theek ek poora andar ka bag padhti hai.

Kul pay `2147483647` se bada ho sakta hai: 64-bit number lo (C++ aur C me `long long`, Java me `long`).
