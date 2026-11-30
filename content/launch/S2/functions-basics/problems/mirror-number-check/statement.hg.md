Kavya roz city bus se college jaati hai, aur wo purane bus pass jama karti hai. Wo pass ko **lucky** kehti hai jab uska number ek **mirror number** ho: baayen se daayen aur daayen se baayen ek jaisa padha jaaye. Jaise 4554 aur 7 mirror numbers hain, par 4550 nahi.

Kavya ke paas `t` pass numbers hain. **Har ek ke liye `YES` print karo agar wo mirror number hai, aur `NO` agar nahi.**

Kuch baatein yaad rakho:

- Number 0 mirror number hai. Har ek-digit wala number mirror number hai.
- Number bina aage ke zeros ke likha jaata hai. To 10 ulta padho to 01 hai, jo bas number 1 hai, aur 10 mirror number **nahi** hai.
- Pass number 4·10^9 tak bada ho sakta hai, aur uska reverse usse bhi bada. Ye 32-bit `int` me **nahi** aata.

Isse teen functions se likho:

- `reverseNumber(n)` `n` ke digits ulte kram me karke lautata hai (jaise 1230 se 321 banta hai);
- `isMirror(n)` true lautata hai agar `n` mirror number hai, aur ye `reverseNumber` ka use kare;
- `solve()` ek test case sambhalta hai: ek number padhta hai aur `YES` ya `NO` print karta hai. Tumhara `main` `t` padhta hai aur `solve()` ko `t` baar bulata hai.
