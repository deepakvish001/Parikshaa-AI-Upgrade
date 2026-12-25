## Samasya

**Bookings aise lo ya mana karo ki beech me cleaning break hamesha rahe.**

```text
Input     Output
6 2       1
B 10 20   1
B 30 40   0
B 21 27   1
B 22 28   1
C 10      1
B 5 20
```

21, end 20 ke sirf 1 unit baad hai, to mana. 22 se 28 pehle aur baad me 2 units chhodta hai, jo theek kaafi hai.

## Samasya samjho

- `end` wala pal khali hai.
- Break nayi booking ke pehle aur baad dono taraf chahiye.
- `cancel` sirf start time dekhta hai.

> **Note:** Saved bookings overlap nahi karti, to start se sort karne par end bhi sorted hote hain.

## Hal tak pahuncho

### Example 1: gap 1 aur beech ka slot

Gap 1 ke saath 3 se 6 aur 12 se 15 save karo. 7 se 11 try karo: 6 + 1, 7 se upar nahi aur 11 + 1, 12 se upar nahi, to save. 16 se 18: 15 + 1, 16 se upar nahi, save. 6 se 7: mana, 6 + 1, 6 se upar hai.

**Kyun ye example?** Isme break ka theek-theek fit bhi hai aur chhoo jaane wala mana bhi.

### Brute force

Har nayi booking ko saari saved bookings se milao. 40000 bookings par karib 80 karod comparisons.

### Optimal

Start se end ka ordered map rakho. Naye start par ya baad wali pehli booking aur usse pehle wali lo. Dono me se koi bahut paas na ho to daalo. Cancel key se seedha erase hai.

## Code likho

Ek `TurfDiary` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turf-bookings-with-cleaning-ga-run]]

Time complexity O(log q) with a tree map hai aur extra space O(q) hai.

Aam galti: sirf ek padosi check karna, ya `>=` lagana jisse theek-theek break mana ho jaaye.

**Alag-alag intervals ke sorted set me naye ko sirf do padosiyon se darna hai.**
