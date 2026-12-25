## Samasya

**Wo kona k chuno jo khet ko do sabse barabar hisson me baante.**

```text
Input   Output
7       4 1
0 0
4 0
6 3
4 6
0 6
-2 3
-1 1
```

Total ka do guna area 73 hai. Kone 4 tak medh se 36 aur 37 bante hain, to farak 1 hai.

## Samasya samjho

- Kone clockwise ya ulti taraf ho sakte hain.
- Hum do guna area se kaam karte hain, to sab kuch integer rehta hai.
- `k`, 3 se `n−1` tak hai, to dono hisse asli khet hain.

> **Note:** Values karib 8·10^18 tak jaati hain: 64-bit integers lo, JavaScript me BigInt. Aadha kabhi mat karo.

## Hal tak pahuncho

### Example 1: ek pentagon

Kone (0,0), (4,0), (4,2), (2,4), (0,2) lo. Kone 1 wale triangles ke do guna area 8, 12 aur 4 hain, total 24. k = 3 par hissa 8 hai aur farak |24 − 16| = 8. k = 4 par hissa 20 hai aur farak 16. To k = 3.

**Kyun ye example?** Pehla hissa do medhon ke beech aadhe ko paar karta hai, to aadhe ke dono taraf dekhna padta hai.

### Brute force

Har k ke liye dono hisson par shoelace formula chalao. Ye n² kaam hai, lagbhag ek billion terms.

### Optimal

Convex polygon me saare triangles (1, i, i+1) andar hote hain, overlap nahi karte aur ek hi taraf ghoomte hain. To hissa `1..k` theek `i < k` wale triangles ka jod hai, aur uska do guna area unke absolute cross products ka running sum hai. Kone 1 se naapne par har cross product khet ke do guna area se bada nahi, to overflow nahi hota. Har `k` ke liye farak `|T − 2P|` hai; pehla sabse chhota rakho.

## Code likho

Input padho, `fairBund` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-fair-split-of-a-convex-f-run]]

Time complexity O(n) hai aur extra space O(1) extra hai.

Aam galti: aadha paar karne wale pehle k par ruk jaana, jabki usse pehle wala zyada paas ho sakta hai.

**Fan triangles area ke sawaal ko prefix sum bana dete hain.**
