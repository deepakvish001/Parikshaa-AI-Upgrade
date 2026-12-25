## Samasya

**k paas-paas gharon ke saare blocks me sabse kam ulte jodon wala block batao.**

```text
Input         Output
6 3           4 0
5 2 4 1 3 6
```

Block ke jode sirf block ke andar ginte hain, aur sabse kam ginti wala pehla block print hota hai.

## Samasya samjho

- Jodaa tabhi hai jab pehli reading strictly badi ho.
- Saare blocks ki lambai `k` hai, aur aise n−k+1 blocks hain.
- Ginti karib 5·10^9 tak ja sakti hai, to 64-bit integer lo.

> **Note:** Har block ko shuru se ginne me lagbhag saara kaam dobara hota hai.

## Hal tak pahuncho

### Example 1: chhoti lane

Readings 3, 1, 2, 4 aur k = 3 lo. Pehle block 3, 1, 2 ke jode (3,1) aur (3,2) hain, yaani 2. Ab 3 niklta hai: do chhoti readings bachti hain, to 2 ghatao. Phir 4 aata hai: koi reading badi nahi, to 0 jodo. Naye block me 0 hai.

**Kyun ye example?** Isse ek slide ke dono badlaav alag-alag dikhte hain.

### Brute force

Har block ka har jodaa gino. k karib 10^5 ka aadha ho to karib 10^14 comparisons.

### Optimal

Block daayein jaata hai to pehla ghar niklta hai. Uske jode un gharon se the jinki reading strictly chhoti hai, aur wo sab uske baad hain. Naya ghar sabke baad hai, to uske jode strictly badi readings se bante hain. Dono block ke andar ki readings par ginti ke sawaal hain. Readings ko saari values me unki rank se badlo aur binary indexed tree me rakho ki har rank ki kitni andar hain. Ek slide kuch O(log n) walks hai. Sabse chhoti ginti wala pehla start yaad rakho.

## Code likho

Input padho, `calmestBlock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:calmest-meter-block-audit-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar ginti par best badal dena, jisse tie me aakhri block milta hai.

**Window chale to nikalne wale aur aane wale ka hissa nikaalo, poori window dobara nahi.**
