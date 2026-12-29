Tumhe `t` numbers milte hain. **Har number `n` ke liye `n` power of two ho to `YES`, warna `NO` print karo.** Powers of two hain 1, 2, 4, 8, 16, aise aage. 1 bhi ginta hai (`1 = 2^0`).

Isse ek recursive function se likho, bina loop ke:

- `isPowerOfTwo(n)` true ya false lautata hai.
- Agar `n = 1`, to jawab haan hai.
- Agar `n` odd hai (aur 1 se bada), to teams ki jodi nahi banti, to jawab nahi hai.
- Warna `n` ka jawab `n / 2` ka jawab hai, yaani agla round.

Numbers `10^18` tak bade ho sakte hain, isliye 64-bit integers lo. Recursion zyada se zyada lagbhag 60 calls gehri jaati hai.
