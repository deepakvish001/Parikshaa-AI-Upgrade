## Samasya

**Members ko do halls me aise bithao ki kisi ke paas uski limit se zyada dushman na hon.**

```text
Input     Output
4 2       BABA
0 0 0 0
0 0 0 0
1 2
3 4
```

Saari limits 0 hain to dushman alag hone chahiye, aur BABA dono jodiyon ko alag karta hai.

## Samasya samjho

- Limit sirf apne hall ke dushman ginti hai.
- Waada a + b ≥ dushman − 1 hi seating ko mumkin banata hai.
- Koi bhi sahi seating chalegi.

> **Note:** Ek pass me bithana fail hota hai, kyunki baad me baitha dushman pehle wale ko naaraaz kar sakta hai.

## Hal tak pahuncho

### Example 1: teen ki chain

Dushmaniyan 1-2 aur 2-3 lo, har a = 0 aur b = 1. Sab A se shuru hote hain aur sab naaraaz hain. 1 ko B bhejo: wahan uska koi dushman nahi. Member 2 ko ab bhi 3 dikhta hai, to 2 ko B bhejo: wahan 1 hai, aur b = 1 ise sahta hai. Ab member 3 A me akela hai. Sab khush hain.

**Kyun ye example?** Isse dikhta hai ki ek shift ek member ki madad karke doosron ko badalta hai, phir bhi process khatam hota hai.

### Brute force

Saari 2^n seatings try karo. 25 members ke aage ye bekaar hai.

### Optimal

Agar A wale member ke A me kam se kam a + 1 dushman hain, to B me uske zyada se zyada r − a − 1 ≤ b honge. To use shift karo aur wo theek hai. Ek number dekho: (halls ke andar ki dushmaniyan) minus (har member ki us hall wali limit ka sum). Ek shift ise kam se kam 1 ghatata hai, aur ye hamesha nahi gir sakta. Naaraaz members queue me rakho aur padosiyon ki ginti update karo.

## Code likho

Input padho, `splitHalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-halls-with-rival-limits-run]]

Time complexity O(m · max degree) worst case, close to O(n + m) in practice hai aur extra space O(n + m) hai.

Aam galti: Ek round ke baad ruk jaana, jabki ek shift padosi ko naaraaz kar sakta hai.

**Jab har kharab jagah ka fix ek global number ko ghataye, to bas fix karte raho.**
