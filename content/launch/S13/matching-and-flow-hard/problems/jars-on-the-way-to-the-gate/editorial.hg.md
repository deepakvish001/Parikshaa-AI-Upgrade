## Samasya

**Har plan `t` ke liye batao ki har room ko `t` aur jars milne par kitne chemists bina jar ke jaate hain.**

```text
Input       Output
5 4         7
1 1 2 2     3
3 0 1 0 2   0
0 2 4 5 1   0
0 1 2 6
```

Room 1 se 4 sabse bura hissa hain. Unme 11 chemists aur 4 jars hain, aur har room me `t` aur. Isse 7, phir 3, phir 0 milta hai. Room 5 me chemists se zyada jars hain, to wo kabhi sabse bure hisse me nahi hota.

## Samasya samjho

- Ek jar apne room ke aur us se peeche wale rooms ke chemists le sakte hain, gate ke paas wale rooms ke kabhi nahi.
- Har plan aaj ke jars se shuru hota hai.
- Chemists ki ginti 32 bits se badi ho sakti hai.

> **Note:** Rooms me `p[i] < i` hai, par milana room numbers ke kram se nahi hota. Wo averages ke kram se hota hai.

## Hal tak pahuncho

### Example 1: ek room jo jaldi nahi judna chahiye

Room 1 lo jisme 3 jars zyada hain, aur uske peeche do rooms jinme 9 aur 2 ki kami hai. Averages -3, 9 aur 2 hain. Room 2, room 1 me judta hai: 2 rooms me 6 ki kami, average 3. Ye group ban gaya. Room 3 ka average 2 hai, 3 se kam, to wo akela group hai. `t = 2` ka jawab `6 - 4 = 2` hai, aur room 3, 0 jodta hai.

**Kyun ye example?** Room 3 ko pehle jodne se wo gate wale group me mil jaata aur `t = 2` ka jawab galat aata.

### Brute force

Ek `t` ke liye aakhri room se pehle tak jao aur har kami parent ko do. Ye sahi hai par har plan me `n` steps leta hai, kul 2.5 billion.

### Optimal

Hall ki shart se jawab room 1 wale jude hisse ki sabse badi kami `A - k · t` hai, ya 0. Sabse bade average `A / k` wala group sabse bure hisse me hota hai jab bhi uska parent hota hai. To use parent ke group me milao, ya parent ban chuka ho to use bhi bana do. Bane hue groups ke averages sirf ghatte hain, to `t` ka sabse bura hissa unka ek prefix hai. Prefix sums aur binary search har plan ka jawab dete hain.

## Code likho

Input padho, `withoutJar` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jars-on-the-way-to-the-gate-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: `t = 0` ka sabse bura hissa saare plans ke liye lena.

**Jab ek number poore tree ko badalta hai, averages se ek baar milao aur har value ka jawab do.**
