## Samasya

**Har chamber ke liye D din me sabse zyada coal nikalo, jab use saaf karna hi ho, aur jab saaf karna mana ho.**

```text
Input       Output
5 6         16 0
2 1 3 7 3   16 12
3 4 9 5 2   16 9
1 1 2 2     -1 16
            9 16
```

Best plan 1, 2, 3 hai, 6 din me 16 tonne. Chamber 4 me 7 din lagte hain, to uska pehla number -1 hai.

## Samasya samjho

- Saaf kiye chamber ka chamber 1 tak ka poora raasta bhi saaf hota hai.
- Ek chamber band karne se uske peeche ka sab kuch bhi band hota hai.

> **Note:** Preorder ka matlab: ek chamber, phir uske peeche ka sab, phir agla side hissa.

## Hal tak pahuncho

### Example 1: koodna

Preorder 1, 2, 4, 3 maano, jisme 4, 2 ke peeche hai. 2 ko chhodna 4 ke upar se 3 par kood jaata hai. To 4 ke bina wala plan ya to 4 par koodta hai ya pehle hi 2 par.

**Kyun ye example?** Isse dikhta hai ki "4 ke bina" ke liye 4 ke raaste ka har chamber dekhna hai.

### Brute force

Do side hisson ki tables merge karne me D² steps lagte hain, aur har chamber ke liye dobara karna use 4000 guna kar deta hai.

### Optimal

Preorder me saaf karna jagah x se x + 1 le jaata hai, aur chhodna x + size par. Kisi jagah tab hi pahunchte hain jab uske raaste ke saare chambers saaf hon, to rule apne aap nibhta hai. `head[x]` shuru se x tak ka best hai, `tail[x]` x se ant tak ka. i ke saath: i par head, saaf wala step, aur i + 1 par tail ko dinon ke har baant-vaare par jodo. i ke bina: i ki ya uske raaste ke kisi chamber ki koodan par head aur tail jodo, aur ye maximum tree me neeche bhejo.

## Code likho

Input padho, `withAndWithout` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clear-or-close-each-chamber-run]]

Time complexity O(n · D) hai aur extra space O(n · D) hai.

Aam galti: sirf i ki apni koodan ginna.

**Tree ke chunaav ko line ke steps bana do, to "saath" aur "bina" wo steps ban jaate hain jinhe tum tay kar sakte ho.**
