## Samasya

**Batao sabse upar wali desk se neeche jaane wali sabse lambi chain par kitni desks hain.**

```text
Input              Output
7                  3
10 4 6 8 -1 -1 3
```

Top desk 10 ke neeche desks 4 aur 6 hain. 4 ke neeche 8 hai aur 6 ke neeche 3. Dono chains me 3 desks hain.

## Samasya samjho

- Har number ek desk hai, aur `-1` yaani wahan desk nahi.
- Chain hamesha upar se shuru hoti hai aur sirf neeche jaati hai.
- Lambai me desks gini jaati hain, unke beech ke steps nahi.

> **Note:** Desk numbers ka koi matlab nahi. Jawab sirf tree ki shape se banta hai.

## Hal tak pahuncho

### Example 1: ek lambi side

`2 7 1 -1 -1 8` lo. Top desk 2 ke neeche desks 7 aur 1 hain. Desk 7 ke neeche kuch nahi, to uska jawab 1. Desk 1 ke neeche ek desk 8 hai jiska jawab 1 hai, to desk 1 ka jawab 2. Top desk 1 aur 2 me se bada leti hai aur khud ko jodti hai, to 3.

**Kyun ye example?** Dono sides ki lambai alag hai, to bada wala chunna hai, dono ko jodna nahi.

### Brute force

Har desk ko level number do, upar wali desk se ek zyada, aur sabse bada rakho. Ye bhi O(n) hai, par tree arrays me rakhna padta hai.

### Optimal

Har desk par ek chhota sawaal poochho: yahan se shuru hone wali sabse lambi chain kitni hai? Na hone wali desk 0 batati hai. Asli desk pehle left aur right desk se poochhti hai, bada jawab leti hai aur apne liye 1 jodti hai. Top desk ka jawab hi poore sawaal ka jawab hai. Har desk ek baar dekhi jaati hai, to time O(n) hai. Call stack tree jitni gehri hoti hai.

## Code likho

Input padho, `longestChain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:desks-on-the-longest-approval-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: dono jawab jod dena. Tab dono sides ki desks gin li jaati hain, jo neeche jaati ek chain nahi hai.

**Pehle bachchon se jawab lao, phir parent ka jawab banao.**
