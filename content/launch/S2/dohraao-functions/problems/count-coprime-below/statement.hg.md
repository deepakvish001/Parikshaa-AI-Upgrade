**`t` boards me har ek ke liye print karo ki 1 se `n` tak kitne numbers `n` ke friends hain.**

`x`, `n` ka **friend** (**coprime**) hai jab 1 se bada koi number dono ko divide na kare, yaani `gcdOf(x, n) = 1`. Jaise, 12 ke friends 1, 5, 7 aur 11 hain. Number 9, 12 ka friend nahi hai, kyunki 3 dono ko divide karta hai.

`countCoprime(n)` likho jo ye ginti return kare. `n` `10^10` tak hai, to har `x` par `gcdOf` bahut slow hai: `n` ke prime factors square root par rukne wale loop se nikalo aur unse gino.

1 har `n` ka friend hai, to jawab kabhi 0 nahi. `n = 1` par 1, kyunki `gcdOf(1, 1) = 1`. Jawab `2^31` paar kar sakta hai, 64-bit integers lo.
