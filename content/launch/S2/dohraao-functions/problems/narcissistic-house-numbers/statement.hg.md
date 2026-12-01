Chandigarh ki ek housing colony me retired maths teacher Kapoor sir Diwali par bachchon ke saath ek pasandeeda game khelte hain. Wo ek house number ko **proud** kehte hain agar wo apne hi digits se ek khaas tareeke se ban sake.

House number ke digits gino. Us ginti ko `k` kaho. **Har digit ko power `k` tak** le jao, aur nateeje jodo. Agar sum khud house number ho, to number proud hai.

Jaise, 153 me 3 digits hain, aur 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153, to 153 proud hai. 1634 me 4 digits hain, aur 1^4 + 6^4 + 3^4 + 4^4 = 1 + 1296 + 81 + 256 = 1634, to 1634 bhi proud hai. Par 154 proud nahi hai: 1 + 125 + 64 = 190.

Ek digit wala house number hamesha proud hota hai, kyunki 7^1 = 7.

Tumhe `t` house numbers milte hain. **Har ek ke liye `YES` print karo agar wo proud hai, aur `NO` agar nahi hai.**

Isse teen chhote functions se likho:

- `countDigits(n)` batata hai ki `n` me kitne digits hain (andar ke zero bhi gine jaate hain, to 370 me 3 digits hain);
- `power(base, exp)` loop se `base` ko `exp` power tak le jaakar lautata hai;
- `digitPowerSum(n)` baaki do functions ka use karke har digit ko `countDigits(n)` power tak le jaakar sabka sum lautata hai.

House numbers zyada se zyada 10^9 hain. Sum 2^31 se aage ja sakta hai, isliye use 64-bit integer me rakho.
