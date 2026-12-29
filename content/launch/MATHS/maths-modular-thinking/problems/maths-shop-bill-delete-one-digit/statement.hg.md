Ek bahut lamba number digits ki string `s` ke roop me diya hai. Theek **ek** digit mitana hai; baaki apna order rakhte hain aur number ki tarah padhe jaate hain. Leading zeros allowed hain aur value nahi badalte.

**`k` se sabse chhota remainder batao jo mil sakta hai, aur mitaye jaane wale digit ki position.**

- `x` ka `k` se remainder wo hai jo saare poore `k` nikaalne ke baad bachta hai: 17 ka 5 se remainder 2.
- Position left se `1` se shuru hoti hai.
- Kai positions sabse chhota remainder dein to sabse chhoti position lo.

Function `bestDelete(s, k)` likho (Python aur C me: `best_delete`) jo remainder aur position lautaye.
