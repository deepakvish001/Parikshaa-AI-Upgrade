Shanti Niketan Hostel ka maths club har Sunday **Friendly Numbers** naam ka game khelta hai. Club ki secretary, Tanvi, board par ek number `n` likhti hai.

1 se `n` tak ka ek number `x`, `n` ka **friend** hai jab 1 se bada koi bhi number `x` aur `n` dono ko divide na kare. Doosre shabdon me, `gcdOf(x, n) = 1`. Aise numbers ko `n` ke **coprime** kehte hain.

Jaise, 12 ke friends 1, 5, 7 aur 11 hain. Number 9, 12 ka friend nahi hai, kyunki 3 dono ko divide karta hai.

Tumhe `t` boards milte hain. **Har board ke liye print karo ki 1 se `n` tak kitne numbers `n` ke friends hain.**

Ek function `countCoprime(n)` likho jo ye ginti lautaye. Board ke numbers `10^10` tak jaate hain, isliye har `x` ko `gcdOf` se try karna bahut dheema hai. `n` ke prime factors ek aise loop se nikaalo jo square root par ruk jaaye, aur unse ginti karo.

Number 1 har `n` ka friend hai, isliye jawab kabhi 0 nahi hota. `n = 1` ke liye jawab 1 hai, kyunki `gcdOf(1, 1) = 1`. Jawab `2^31` se aage ja sakta hai, isliye 64-bit integers use karo.
