Ek shopkeeper ke paas bahut lamba bill number hai, jo digits ki string `s` hai. Usme se theek **ek** digit mitana hai. Baaki digits paas aa jaate hain, order wahi rehta hai, aur result ko number ki tarah padha jaata hai. Leading zeros allowed hain aur value nahi badalte.

Number `x` ka `k` se **remainder** wo hai jo jitne ho sake utne poore `k` nikaalne ke baad bachta hai. Jaise 17 ka 5 se remainder 2 hai.

**`k` se sabse chhota remainder batao jo mil sakta hai, aur mitaye jaane wale digit ki position.** Position left se `1` se shuru hoti hai. Agar kai positions sabse chhota remainder dein, to sabse chhoti position lo.

Function `bestDelete(s, k)` likho (Python aur C me: `best_delete`) jo remainder aur position lautaye.
