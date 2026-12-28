## Samasya

**Har parcel ke liye sabse kam squared distance wala depot aur wo distance nikaalo.**

```text
Input   Output
2       0 5
3 2 2   1 2
1 2     0 25
5 1     2 1
3 4
0 0
6 0
1 3 1
7
10
3
8
```

Parcel (3, 4) dono depots se 9 + 16 = 25 par hai, isliye chhota number 0 print hota hai.

## Samasya samjho

- `parcels` aur `depots` ki har row `d` numbers wala ek point hai.
- Squared distance maanga hai, isliye root ki zaroorat nahi.
- Distance barabar ho to chhota depot number jeetta hai.

> **Note:** Saari values whole hain aur 2 ki power 53 se kam rehti hain, isliye `float64` har product ko exact rakhta hai aur tie sach mein tie hoti hai.

## Hal tak pahuncho

### Example 1: ek parcel, do depots

Parcel (2, 1) aur depots (3, 3) aur (1, 0). Products 9 aur 2 hain. Depots ki squared lengths 18 aur 1 hain. To length minus do guna product 0 aur -3 hai. Parcel ka apna 5 jodo: distances 5 aur 2 hain, aur depot 1 jeetta hai.

**Kyun ye example?** Bada product door wale depot ka hai, isliye akela product faisla nahi kar sakta.

### Brute force

Har pair aur har number par loop chalao. Sabse bade din mein 160 million steps hain, plain Python mein bahut dheema.

### Optimal

Square ko kholo. Parcel ka apna hissa poori row mein same hai aur depot ka apna hissa poore column mein same. Sirf beech wale hisse ko dono chahiye, aur saare pairs ke liye wo `(n, m)` shape ka ek matrix product hai. Usi table par in place kaam karo, taaki bada array ek hi ho. Parcel ka hissa jeetne wala depot nahi badal sakta, isliye use ant mein sirf chuni hui values mein jodo.

## Code likho

Input padho, `nearest_depot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m d) hai aur extra space O(n m) hai.

Aam galti: Ek extra axis banakar subtract karna. Jawab sahi hai, par jahan ek table kaafi hai wahan `d` badi tables banti hain aur memory khatam ho jaati hai.

**Square ko kholo, aur distances ki table ek matrix product ban jaati hai.**
