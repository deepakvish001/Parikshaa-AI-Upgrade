## Samasya

**`main` ke do pointers ko functions ke andar se kaise aage badhayein aur swap karein?**

```text
Input   Output
3 4     1 3
5 0 2   2 3
G A     3 2
N A     3 2
S S     6 0 3
G A
```

A bed 1 par dose deti hai aur bed 2 par jaati hai. Trade ke baad A bed 3 par aur B bed 2 par, aur aakhri dose bed 3 par padti hai.

## Samasya samjho

- Nurse dose counts ke array mein ek pointer hai.
- Trade sirf pointers badalta hai; array waisa hi rehta hai.

> **Note:** `int **at` mein ek `int *` ka address hai, to `*at` pointer hai aur `**at` count.

## Hal tak pahuncho

### Example 1: values se dekha gaya trade

A ko 8 doses wale bed par aur B ko 3 wale par rakho. `trade_places` mein `*a` bachao, `*b` ko `*a` mein copy karo, phir bacha hua pointer `*b` mein daalo. Ab A 3 wale bed ko dekhti hai aur B 8 wale ko. Koi number hila nahi.

**Kyun ye example?** counts swap karne par A aur B ke beds pehle jaise print honge aur doses ki list bigad jaayegi.

### Brute force

Pointers bhool kar do bed numbers rakho. Output sahi aata hai, par kaam un pointers ko badalna hai jo `main` ke paas hain, aur function ye sirf unke address se kar sakta hai.

### Optimal

`main` `next_bed(&a, beds, n)` aur `trade_places(&a, &b)` call karta hai. `next_bed` mein `*at` agar `beds + n - 1` ke barabar ho to `*at = beds`, warna `*at` mein ek jodo. `trade_places` mein `int *` temporary se `*a` aur `*b` swap karo. Har command constant time leta hai.

## Code likho

Input padho, `next_bed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(1) hai.

Aam galti: swap mein `**a` aur `**b` likhna, jisse dose counts badal jaati hain aur nurses wahin khadi rehti hain.

**Ek star zyada matlab ek level upar: pointer badalna ho to pointer ka address do.**
