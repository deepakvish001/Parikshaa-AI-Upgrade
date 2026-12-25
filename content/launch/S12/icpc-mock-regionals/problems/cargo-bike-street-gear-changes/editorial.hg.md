## Samasya

**Sabse sasta safar nikaalo jahan har sadak ka gear hai aur gear badalne ka cost unka difference hai.**

```text
Input      Output
3 3        12
1 2 5 4
2 3 9 4
1 3 1 20
```

Junction 2 wala raasta 4 + 4 + 4 = 12 ka hai, seedhi sadak 20 ki.

## Samasya samjho

- Pehla gear free hai.
- Junction par sirf wahan ki sadkon ke gears matter karte hain.

> **Note:** Jawab karib 4 billion tak ja sakta hai, isliye 64-bit integer lo.

## Hal tak pahuncho

### Example 1: ek junction tak do raaste

Junction 2 tak gear 1 wali sadak se 1 second me ya gear 100 wali se 5 seconds me pahunchte hain. Agli sadak ko gear 100 chahiye aur 1 second lagta hai. Pehla tareeka 1 + 99 + 1 = 101 ka hai, doosra 5 + 1 = 6 ka.

**Kyun ye example?** Junction par sabse jaldi pahunchna hamesha best nahi hota.

### Brute force

Har use hui sadak ka time rakho aur har agli sadak try karo. 40000 sadkon wale junction par ye billions checks hain.

### Optimal

Point ek junction aur wahan ka ek gear hai. Sadak apne do points ko chalne ke time se jodti hai. Junction ke andar gears sort karo aur padosiyon ko dono taraf difference se jodo, kyunki a se c badalna a se b se c jitna hi hai jab b beech me ho. Isse karib 2m points aur 3m links bante hain. Junction 1 ke har point par 0 se Dijkstra shuru karo aur junction n ke pehle point par ruk jao.

## Code likho

Input padho, `fastestRide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cargo-bike-street-gear-changes-run]]

Time complexity O(m log m) hai aur extra space O(m) hai.

Aam galti: har junction par sirf ek best time rakhna aur gear bhool jaana.

**Bahut cheezon ke beech |a - b| cost ke liye sorted order me sirf padosiyon ke links kaafi hain.**
