## Samasya

**Har din s se shuru hokar saare stops tak ka sabse chhota safar nikaalo, khatam kahin bhi ho.**

```text
Input       Output
5 2         13
1 1 2 2     5
3 2 4 1
1 3 4 3 5
4 1 5
```

Din 1 par har sadak chahiye. Sabko do baar chalane me 20 km lagte hain. Gaon 4 par khatam karne se wapsi ke 7 km nahi chalte, to 13 bachte hain.

## Samasya samjho

- Sadkein ek tree banati hain, to do gaon ke beech theek ek raasta hai.
- `parent` aur `len` pehle ke baad har gaon ki ek sadak dete hain.
- Van us stop par khatam karti hai jo sabse faydemand ho.

> **Note:** Har din poore tree par ek pass bahut slow hai: time sirf stops par lagna chahiye.

## Hal tak pahuncho

### Example 1: ek chhoti side branch aur ek lambi

Start gaon 1, ek stop ek branch par 2 km door aur ek stop doosri branch par 9 km door lo. Round trip 22 km hai. Pehle 2 km wala, aakhir me 9 km wala: 2 + 2 + 9 = 13, yaani 22 − 9.

**Kyun ye example?** Bachne wala hissa theek aakhri stop se ghar ka raasta hai, isliye sabse door stop aakhir me hona chahiye.

### Brute force

Stops ke har kram ko try karo, ya har din poora tree chalo. Pehla factorial hai aur doosra karib ek billion steps.

### Optimal

`s` par wapas aane me `s` aur stops ko jodne wali har sadak do baar chalti hai, aur koi nahi. Wapas na aane par aakhri stop se `s` ka raasta bachta hai, aur hum hamesha sabse door wale par khatam kar sakte hain. Round trip jaldi nikaalne ke liye `s` aur stops ko depth-first kram me sort karo aur padosiyon ki dooriyan jodo, aakhri se pehle wali bhi: har zaroori sadak theek do baar ginti hai. Doori depths aur lowest common ancestor se aati hai. `parent_i < i` hone se order aur heavy chains me recursion nahi chahiye.

## Code likho

Input padho, `deliveryRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:van-round-on-the-road-tree-run]]

Time complexity O((n + K) log n), K is the sum of all k hai aur extra space O(n + K) hai.

Aam galti: sabse gehre stop ki depth ghatana. Doori `s` se naapni hai.

**Depth-first kram se round trip, usme se sabse lamba wapsi raasta ghatao.**
