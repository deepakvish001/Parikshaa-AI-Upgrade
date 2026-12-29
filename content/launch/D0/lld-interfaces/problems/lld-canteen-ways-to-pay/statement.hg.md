**`Cash`, `Upi`, `Khata` aur `Counter` classes likho**, taaki canteen ka counter kisi bhi tareeke se paise le sake.

`PayMethod` interface diya hua hai:

- `pay(amount)`: `amount` rupaye dene ki koshish karta hai. De diye to true return karta hai. Mana hua to false, aur tab kuch nahi badalta.
- `left()`: ye tareeka abhi aur kitne rupaye de sakta hai.

Tumhare teen tareeke:

- `Cash(inHand)`: tab deta hai jab haath mein cash kam se kam `amount` ho.
- `Upi(balance, limit)`: tab deta hai jab balance kam se kam `amount` ho **aur** `amount` `limit` se zyada na ho. Limit ek payment ki hai. `left()` balance hai.
- `Khata(limit)`: student baad mein deta hai. Jab tak kul udhaar, is bill ke saath, `limit` se zyada na ho, tab tak deta hai. `left()` matlab `limit` minus udhaar.

`Counter()` ke teen methods hain:

- `collect(amount, method)`: method se paise maangta hai, aur uska jawab return karta hai.
- `taken()`: yahan jitne bill bhare gaye unka jod, tareeka koi bhi ho.
- `refused()`: yahan kitne bill mana hue.

Tumhari classes ke aas paas ke program ka apna chautha tareeka hai, `Coupons`, aur wo use tumhare `Counter` ko deta hai. Isliye `Counter` ye na pooche ki method kis class ka hai.
