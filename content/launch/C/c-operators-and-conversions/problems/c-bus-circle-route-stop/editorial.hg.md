## Samasya

**Move peeche bhi ja sakta ho to gol route par stop kaise nikaalein?**

```text
Input   Output
5 3     1 2 2
7       0 -3 4
-3      -1 -4 0
-9
```

Paanch stops par saat aage matlab ek chakkar aur do stops, isliye bus stop 2 par hai. Stop 2 se teen peeche ginti `-1` par aati hai, jo stop 4 hai. Stop 4 se nau peeche stop 0 aata hai.

## Samasya samjho

- Negative numbers par `/` aur `%` C ke hisaab se chalte hain: fraction zero ki taraf hata diya jaata hai.
- Stop hamesha `0` se `k - 1` tak hota hai, remainder negative ho tab bhi.

> **Note:** `full_rounds` aur `left_steps` negative ho sakte hain, stop nahi.

## Hal tak pahuncho

### Example 1: start ke paar peeche ka move

`k = 6` lo, bus stop 2 par aur move `-9`. C deta hai `-9 / 6 = -1` aur `-9 % 6 = -3`. Ab `2 + (-3) = -1`, jo koi stop nahi hai. `6` jodne par `5` milta hai, aur `5 % 6` phir bhi `5` hai. Stop 2 se teen stops peeche sach mein stop 5 hai: stop 1, stop 0, stop 5.

**Kyun ye example?** akela remainder negative tha, aur ek extra `k` ne use theek kar diya.

### Brute force

Ek ek stop chalo aur `k - 1` se `0` par kood jao. Sahi hai, par do billion stops wale do hazaar moves bahut zyada steps hain.

### Optimal

`s % k` `-(k - 1)` aur `k - 1` ke beech hota hai. `now` jodne par wo `-k` se upar rehta hai, isliye ek baar `k` jodne se zero ya zyada ho jaata hai. Aakhri `% k` use `k` se neeche le aata hai. Saare numbers chhote rehte hain, kyunki `k` zyada se zyada das lakh hai.

## Code likho

Input padho, `stop_after` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `(now + s) % k` likh kar maan lena ki answer kabhi negative nahi hoga; C mein ho sakta hai.

**C mein remainder left number ka sign rakhta hai, isliye negative wale khud theek karo.**
