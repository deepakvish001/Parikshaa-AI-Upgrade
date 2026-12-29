Line me `n` hooks hain, number `1` se `n`, har ek par ek sari hai, aur hook `i` wali sari ko hook `home[i]` par hona chahiye. **Har sari ko uske home par kam se kam kul kharche me pahunchao, aur swaps kram me lautao.**

- Saare home alag hain.
- Kisi bhi do hooks `i` aur `j` ki saris badal (swap) sakte ho. Us swap ka kharcha `|i − j|` hai, yaani hooks ke beech ke kadam.
- Swaps ki ginti chhoti hona zaroori nahi, sirf kul kharcha sabse kam hona chahiye.
- `200000` swaps tak ki koi bhi sahi list chalegi.

Function `planSwaps(n, home)` likho (Python aur C me: `plan_swaps`) jo swaps ko hook numbers ki jodiyon ki list me lautaye. C me wo hooks `first` aur `second` me likhta hai aur swaps ki ginti lautata hai.
