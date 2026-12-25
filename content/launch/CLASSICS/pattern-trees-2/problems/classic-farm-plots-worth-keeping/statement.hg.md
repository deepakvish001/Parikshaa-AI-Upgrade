Harpreet ke farm me `n` khet hain jo raaston se ek tree ki shakal me jude hain. Khet `1` gate par hai. Har khet se aage zyada se zyada do khet tak raasta jaata hai. Khet `i` saal me `value[i]` rupaye kamata hai, aur negative number ka matlab nuksaan hai.

Ek **route** khet `1` se shuru hota hai, hamesha aage badhta hai, aur sirf **end plot** par rukta hai: aisa khet jisse aage koi khet nahi. Route ka total us par aane wale values ka sum hai. Route **good** hai agar uska total kam se kam `limit` ho.

Jis khet se guzarne wala har route good nahi hai, wo khet hata diya jaata hai. **Wo khet batao jo bachte hain: jo kam se kam ek good route par hain.**

Function `worthPlots(n, limit, value, parent)` likho (Python aur C me: `worth_plots`) jo bachne wale kheton ke number badhte kram me lautaye.
