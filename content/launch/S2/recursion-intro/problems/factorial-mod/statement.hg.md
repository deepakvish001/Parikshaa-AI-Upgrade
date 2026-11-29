Patang utsav par Arjun ke paas `n` patang hain, sab alag rang ki. Wo unhe ek ke baad ek udaana chahta hai aur sochta hai: **wo unhe kitne alag kramon me uda sakta hai?** Pehli patang `n` me se koi bhi ho sakti hai, agli bachi hui `n - 1` me se koi bhi, aur aise hi, to jawab hai `n! = n · (n - 1) · ... · 2 · 1`. Koi patang na ho to theek ek kram hai (kuch mat karo), isliye `0! = 1`.

Ye numbers bahut tezi se badhte hain, isliye **`n!` modulo `1000000007` print karo** (`1000000007` se divide karne par bachne wala remainder).

Tumhe `t` sawaal milte hain. Isse ek recursive function se likho, bina loop ke:

- `factMod(n)` `n! % 1000000007` lautata hai.
- Base case `n ≤ 1` hai: `0! = 1! = 1`.
- Recursive case me `factMod(n)` = `n · factMod(n - 1)`, aur **har multiply ke baad** `% 1000000007` lo, 64-bit numbers ke saath (C++ me `long long`, Java me `long`).

Recursion zyada se zyada 5000 calls gehri jaati hai.
