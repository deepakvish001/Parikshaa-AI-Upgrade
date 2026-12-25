Dussehra par `n` rocket ek row me rakhe hain, aur rocket `i` ka colour code `a[i]` hai. Rockets **isi order me** teen shows me chalaye jaate hain. Har show padosi rockets ka ek block leta hai: pehle show me kam se kam 1 rocket, **beech wale show me kam se kam `k` rockets**, aur aakhri show me kam se kam 1. Har rocket use hota hai.

Show ka colour us ke rockets ke codes ka bitwise XOR hai. Organiser chahta hai ki **teeno shows ka colour same ho**.

**Row ko aise teen shows me kaatne ke tareeke gino.** Do tareeke alag hain agar kam se kam ek rocket alag show me jaata hai. Koi tareeka na ho to ginti 0 hai.

Function `countShows(n, k, a)` likho (Python aur C me: `count_shows`) jo ye ginti lautaye. Ye 32 bits se badi ho sakti hai.
