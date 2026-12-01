Shimla ke science fair ke liye Kabir ne ek chhota sensor banaya jo usne poore hafte ek khidki par chhod diya. Har kuch minute me ye ek reading save karta hai: `-1000` se `1000` tak ka ek whole number. Kai readings **negative** hain.

Ab use apne chart ke liye ek saaf table chahiye: **har alag reading jo aayi, aur wo kitni baar aayi, sabse chhoti reading se sabse badi tak.**

Tumhe `n` readings milti hain. Har alag reading ke liye ek line print karo: reading aur uski ginti.

Count array me box `-35` nahi ho sakta. Isliye ek **offset** lo: reading `x` box `x + 1000` me jaati hai. Tab `-1000` box `0` me aur `1000` box `2000` me jaata hai, isliye `2001` boxes kaafi hain.

Function `countWithOffset(a)` likho. Ye `2001` boxes wala count array `cnt` lautata hai, jahan `cnt[x + 1000]` batata hai ki `x` kitni baar aaya. Input padhne, boxes par chalne aur box `b` ko reading `b - 1000` ki tarah print karne ka code pehle se likha hai.

Jo readings kabhi nahi aayin, wo print nahi hoti.
