Kai sawaal poochhte hain: **kitne i < j pairs kuch share karte hain?** Barabar values, same remainder, same signature. Har pair jaanchna O(n²) hai. Ilaaj phir se complement pattern hai, jahan partner bas "same key wala pichhla item" hai:

```text
cnt = empty map
for each item x, left to right:
    k = key(x)
    pairs += cnt[k]      # x pairs with every earlier item that has key k
    cnt[k] += 1          # then x waits for later partners
```

Har pair (i, j) theek ek baar kyun gina jaata hai? Wo j par gina jaata hai, jab i pehle se map me hai. Wo i par nahi gina jaata, kyunki j abhi map me nahi hai. Aur x apne lookup ke baad hi daala jaata hai, to wo kabhi khud se pair nahi banata. Yahi niyam hai **pehle gino, phir jodo**.

Same total paane ka ek doosra tareeka bhi hai. Agar koi key c baar aati hai, to wo c·(c − 1)/2 pairs deti hai: c items me se 2 chuno. Ise saari keys par jodo. Dono tareeke same jawab dete hain. Ek-pass wala roop badalna aasaan hai, jaise "j − i ≤ w wale pairs" ya aisi key jo position par nirbhar ho.

**Jawab bahut bada ho sakta hai.** 10^5 barabar keys 10^5·(10^5 − 1)/2 = 4999950000 pairs deti hain. Ye 2147483647 se zyada hai, jo sabse bada `int` hai. Pair ki ginti C++ me `long long` aur Java me `long` me rakho. Guna bhi 64 bits me karo: `int c` ke saath product `c * (c - 1)` `long long` me store hone se pehle hi overflow ho jaata hai.

**Hal kiya udaharan 3.** Patna ki ek kirana dukaan har din apne cash box ka badlaav likhti hai: `7 -3 12 4 -8 9 5 -1`. Kaunse dinon ke pairs k = 5 ke multiple se alag hain? 2 values ka antar k ka multiple tabhi hai jab unka mod k remainder same ho, to key remainder hai.

Par C++ aur Java me `-3 % 5` `-3` hai, 2 nahi. Saadi `x % k` key ke saath 7 aur -3 alag groups me jaate hain, aur ginti 9 ki jagah 3 aati hai. Safe key C++ me `((x % k) + k) % k` aur Java me `Math.floorMod(x, k)` hai. Program 9 ko formula aur brute force dono se jaanchta hai. Phir wo 100000 dinon par 4999950000 pairs ginta hai jo 1 remainder share karte hain.

> **Note:** "i < j wale pairs" aur "i ≠ j wale ordered pairs (i, j)" me 2 guna ka fark hai. Code se pehle padho ki sawaal kaunsa chahta hai.
