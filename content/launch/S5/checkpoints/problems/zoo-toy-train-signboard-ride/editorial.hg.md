## Samasya

**Zyada se zyada k visits ke stars jodo, jab har enclosure agle ki taraf bhejta hai.**

```text
Input       Output
5 1 10      23
2 3 4 2 0
5 1 2 3 9
```

Train 1, 2, 3, 4 dekhti hai aur phir signboard use 2 par bhejta hai. Enclosure 1 ke baad loop 2, 3, 4 har baar 1 + 2 + 3 stars deta hai. Baaki nau visits teen loops hain, to total 5 + 18 = 23 hai.

## Samasya samjho

- Kisi enclosure ko dobara dekhne par uske stars dobara milte hain.
- `k` visits ginta hai, aur start pehla visit hai.
- Ticket khatam hone se pehle bhi ride exit par ruk sakti hai.

> **Note:** Total karib 10^15 tak ja sakta hai, to 64-bit type lo.

## Hal tak pahuncho

### Example 1: chhoti tail aur do ka loop

Signboards 2, 3, 2, stars 4, 1, 5, start 1 aur `k = 6` lo. Visits 1, 2, 3, 2, 3, 2 hain. Enclosure 1 se 4 milte hain. Paanch visits bache: 6 wale do loops aur phir enclosure 2 ka 1. Total 17 hai.

**Kyun ye example?** Start loop ke bahar hai aur aakhri loop adhoora hai, to dono baatein chahiye.

### Brute force

Train ko ek ek stop chalao. `k` 10^12 ke paas ho to ye ek trillion moves hain, ghanton lagenge.

### Optimal

Sirf `n` enclosures hain, to `n` visits ke andar train ya to nikal jaati hai ya koi dohraati hai. Har naye visit ke baad running total rakho. Repeat par uske pehle visit se aage ka hissa loop hai. Bache visits ko loop size se divide karo aur bacha hissa jodo.

## Code likho

Input padho, `rideStars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zoo-toy-train-signboard-ride-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: start se poora path dohraana. Loop se pehle wali tail sirf ek baar aati hai.

**next pointers par lambi walk ek tail aur ek loop hoti hai, to loops division se gino.**
