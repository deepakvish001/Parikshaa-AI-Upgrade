## Samasya

**Sacks ko upar le jaane wale bahut se subtree games ke winner batao, jab piles badalte rehte hain.**

```text
Input       Output
5 6 2       ABAB
1 2 3 1
5 1 2 3 4
2 1
1 5 3
2 1
2 2
1 4 2
2 2
```

Winner A hota hai jab odd chaalon wale camps ka XOR zero nahi, jisse ABAB milta hai.

## Samasya samjho

- Store sawaal wala camp hai, hamesha camp 1 nahi.
- Ek chaal sacks ko k camps le jaati hai, ya store paas ho to kam.
- Store par pade sacks game se bahar hain.

> **Note:** r distance wale camp ko r divide k, upar round karke, utni chaalein chahiye.

## Hal tak pahuncho

### Example 1: k = 2 wali ek chain

Store ke neeche ek chain lo jisme distance 1, 2 aur 3 par 3, 5 aur 3 sacks hain, aur k = 2. Pehle do camps ko ek chaal aur teesre ko do chaalein chahiye. XOR 3 XOR 5 = 6 hai, to Asha jeetti hai: wo doosre camp se 2 sacks store le jaati hai.

**Kyun ye example?** Isse dikhta hai ki distance khud maayne nahi rakhta, sirf chaalon ki ginti ki parity.

### Brute force

Saare game states search karna phat jaata hai, aur subtree par chalkar XOR nikaalna bhi har game me n leta hai.

### Optimal

Jis pile ko odd chaalein chahiye use odd kaho. Odd piles ka XOR zero ho to har chaal use todti hai: odd pile se lena use badalta hai, aur even pile se le jaana kisi odd pile me sacks jodta hai. Zero na ho to ek odd pile ghatakar zero bana sakte hain. To XOR hi faisla karta hai. Camp u, v ke liye odd hai jab (depth u - depth v - 1) mod 2k, k se chhota ho. Euler tour subtree ko range banata hai. depth v ke har remainder ke liye XOR Fenwick tree rakho: ek badlaav k trees update karta hai, ek game ek padhta hai.

## Code likho

Input padho, `sackGame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ranger-rice-sacks-carry-game-run]]

Time complexity O((n + q · k) log n) hai aur extra space O(n · k) hai.

Aam galti: camp 1 se depth lena, ya har odd distance ginna.

**Staircase game me sirf odd seedhiyan ginti hain.**
