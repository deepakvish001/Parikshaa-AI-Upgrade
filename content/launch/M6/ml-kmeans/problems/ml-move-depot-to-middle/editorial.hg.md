## Samasya

**Har depot ko uske stalls ka mean do, aur jis depot ka koi stall nahi use wahin chhod do.**

```text
Input     Output
1         0.666667 1.000000
4 3 2     4.000000 6.000000
0 0       9.000000 9.000000
1 0
4 6
1 3
0 0 1 0
1 1
5 5
9 9
```

Depot 0 ke teen stalls ke x values 0, 1, 1 aur y values 0, 0, 3 hain, isliye mean (0.666667, 1) hai; depot 2 ka koi stall nahi, wo (9, 9) par rehta hai.

## Samasya samjho

- `owner` batata hai ki har stall kis depot ka hai; usme har depot ka naam aana zaroori nahi.
- Mean har column ka alag liya jaata hai.
- Purani jagah sirf bina stall wale depot ke liye kaam aati hai.

> **Note:** Mean wo jagah hai jahan se stalls tak squared distances ka total sabse chhota hota hai. Isliye ye chaal total ko kabhi kharab nahi kar sakti.

## Hal tak pahuncho

### Example 1: do depots, teen stalls

Stalls 2, 5 aur 9, owners 0, 0, 1 aur purane depots 1 aur 8. Sums 7 aur 9 hain, ginti 2 aur 1. Nayi jagahein 3.5 aur 9 hain.

**Kyun ye example?** Pehla mean whole number nahi hai, isliye whole-number wala jawab array 3 dikhata.

### Brute force

Har depot ke liye saare stalls dekho aur jo match karein unka average lo. Isme poori list `k` baar padhi jaati hai: 20,000 stalls 50 baar.

### Optimal

Ek hi baar kaafi hai. Har stall ki row uske owner ke total mein jodo aur owners ko `minlength=k` ke saath gino, taaki aakhir ke khaali depots chhoot na jaayein. Purane depots ki float copy lo aur sirf un rows ko badlo jinki ginti zero se zyada hai.

## Code likho

Input padho, `move_depots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d + k d) hai aur extra space O(k d) hai.

Aam galti: `total[owner] += stalls` likhna. Owner dobara aaye to NumPy sirf aakhri jod rakhta hai; `np.add.at` sab jodta hai.

**Owner ke hisaab se sum aur ginti lo, aur jahan kuch ho wahin divide karo.**
