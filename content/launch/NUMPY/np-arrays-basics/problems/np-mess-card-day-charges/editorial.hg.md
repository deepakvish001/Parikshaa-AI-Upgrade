## Samasya

**Card mein ek charge bharkar leave wale din bina loop ke kaise saaf karoge?**

```text
Input        Output
2            80 0 80 0 80
5 80 2 2 4   240
3 50 0       50 50 50
             150
```

`80` wale paanch din hain. Slips mein din `2` aur `4` hain, yaani positions `1` aur `3`. Wo boxes `0` ban jaate hain, aur total `80` ka teen guna, yaani `240` hai.

## Samasya samjho

- Slip paise ghataati nahi; wo batati hai ki us din ka charge `0` hai.
- Din `1` position `0` par rehta hai.

> **Note:** `leave` mein ek din do baar ho sakta hai, aur wo empty bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: repeat slip wala hafta

`40` rupaye wale `6` din lo aur slips `6 3 6`. `np.full` chhe boxes `40` ke deta hai. Slips mein se ek ghatane par positions `5 2 5` milti hain. Wahan `0` likhne se position `5` aur `2` saaf hoti hain; position `5` par dobara likhne se kuch nahi badalta. Card hai `40 40 0 40 40 0` aur total `160`.

**Kyun ye example?** isme repeat bhi hai aur aakhri din bhi, yahi do jagah shortcuts galat hote hain.

### Brute force

Rate ki `days` copies ki list banao aur loop mein har slip ka box saaf karo. Ye sahi aur chhota hai, aur in sizes par tez bhi, par NumPy ki suvidha use nahi karta.

### Optimal

`np.full(days, rate, dtype=np.int64)` bhara hua card banata hai. Array se indexing, `card[leave - 1] = 0`, har likhi hui position par ek hi step mein likhta hai. Nayi value `0` hai, pehle kuch bhi ho, isliye repeats nuksaan nahi karte, aur empty `leave` kuch nahi badalta. Slips wale array ki values waisi hi rehti hain, kyunki `leave - 1` ek naya array hai.

## Code likho

Input padho, `mess_card` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(days + k) per case hai aur extra space O(days) hai.

Aam galti: `- 1` bhool jaana, ya har slip ke liye `rate` ghatana, jisse do baar likhe din ka charge negative ho jaata hai.

**Jab repeat sirf ek baar ginna ho, to value set karo, ghatao mat.**
