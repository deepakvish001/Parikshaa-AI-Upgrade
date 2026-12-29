Sirf wo khet rakho jo root se end tak ke aise route par hain jiska total `limit` tak pahunche. `n` khet tree ki shakal me jude hain. Khet `1` gate par hai, aur har khet se aage zyada se zyada do khet tak raasta jaata hai. Khet `i` `value[i]` rupaye kamata hai, aur negative number matlab nuksaan.

**Route** khet `1` se shuru hota hai, hamesha aage badhta hai, aur sirf **end plot** par rukta hai: aisa khet jisse aage koi khet nahi. Route ka total us ke values ka sum hai. Route **good** hai agar total kam se kam `limit` ho.

Jis khet se guzarne wala har route good nahi hai, wo hata diya jaata hai. **Wo khet batao jo bachte hain: jo kam se kam ek good route par hain.**

Function `worthPlots(n, limit, value, parent)` likho (Python aur C me: `worth_plots`) jo bachne wale kheton ke number badhte kram me lautaye.
