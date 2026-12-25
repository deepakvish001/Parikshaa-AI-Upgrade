## Samasya

**Mean, sample standard deviation, p-th percentile aur usse upar kitne marks hain, ye nikalo.**

```text
Input            Output
1                70.0000 15.8114 70.0000 2
5 50
50 70 60 90 80
```

Paanch marks ka mean 70 aur sample spread 15.8114 hai; 50th percentile beech ka mark 70 hai, aur 80 aur 90 usse upar hain.

## Samasya samjho

- Spread `s - 1` se divide hota hai.
- Cut-off ka koi asli mark hona zaroori nahi.

> **Note:** cut-off ke barabar wala mark usse upar nahi hai.

## Hal tak pahuncho

### Example 1: do marks ke beech cut

Marks `2, 4, 9` aur `p = 75` lo. Position 2 × 0.75 = 1.5, yaani 4 se 9 ke aadhe raaste par, to cut 6.5 hai. Sirf 9 upar hai. Mean 5 hai, squares 9, 1 aur 16 hain, aur 26 / 2 = 13 ka root 3.6056.

**Kyun ye example?** position poora number nahi hai, isliye koi ek mark chunne wale rules alag answer dete.

### Brute force

Marks jodo, squared distances ke liye dobara loop chalao, sort karke haath se interpolate karo, phir gino. Sorting se ye O(s log s) hai, jo theek hai, par bahut lines hain jinme galti ho sakti hai.

### Optimal

`marks.mean()` aur `marks.std(ddof=1)` pehle do numbers dete hain; `ddof` batata hai divisor se kitna ghatana hai. `np.percentile(marks, p)` waise hi sort aur interpolate karta hai jaise statement kehta hai. `marks > cut` boolean array hai, aur uska sum hi ginti hai.

## Code likho

Input padho, `report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s log s) hai aur extra space O(s) hai.

Aam galti: bina argument ke `std()` likhna, jo `s` se divide karta hai aur hamesha thoda chhota aata hai.

**Defaults yaad rakho: NumPy ka `std` population wala hota hai.**
