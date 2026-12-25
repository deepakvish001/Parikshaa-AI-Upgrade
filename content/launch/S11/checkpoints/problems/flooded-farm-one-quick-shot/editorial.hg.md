## Samasya

**Ilaaj chuno aur unka order rakho, ek ilaaj ko instant banakar, taaki boat se pehle sabse zyada health points bachein.**

```text
Input     Output
4 6       144
4 50 3
3 40 5
6 100 1
2 10 1
```

Sample 1 me boat minute 6 par nikalti hai. Janwar 3 sabse keemti hai aur poore chhe minute leta hai. Use shot dene par sirf 142 tak pahunchte hain, janwar 1 aur phir janwar 4 ke saath. Janwar 1 ko shot dekar janwar 3 ka normal ilaaj karne se 50 + 94 = 144 milte hain.

## Samasya samjho

- Ilaaj kis minute par khatam hua, bas usse uski value badalti hai.
- Instant wale janwar ka ilaaj minute 0 par sabse achha hai, jahan poora `v_i` milta hai.
- Janwar ko chhodna hamesha allowed hai, isliye koi negative term zabardasti nahi aata.

> **Note:** Ilaaj ka order matter karta hai, isliye input order par seedha knapsack galat hai.

## Hal tak pahuncho

### Example 1: order me do padosi

(t, d) = (6, 1) aur (2, 10) wale janwar lo. Lamba pehle karne par 1·6 + 10·8 = 86 points jaate hain. Chhota pehle karne par 10·2 + 1·8 = 28 points jaate hain.

**Kyun ye example?** a ko b se pehle karne ka extra kharch t_a·d_b hai, aur b ko a se pehle karne ka t_b·d_a. Inhe compare karne se order milta hai.

### Brute force

Har set, har order aur shot ki har jagah aazmao. 15 janwaron par hi 10^12 se zyada orders hain.

### Optimal

Janwaron ko `t / d` se sort karo, `d = 0` wale aakhir me. Har chune hue set ke liye yahi order best hai. Ab khatam hone wale minute par do arrays rakho: shot bacha hai aur shot lag chuka hai. Har janwar ko ya to chhodo, ya normal ilaaj karke minute `x - t` se `x` par jao aur gain `v - d·x` lo, ya shot lagao aur minute `x` par hi gain `v` lo.

## Code likho

Input padho, `mostSaved` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flooded-farm-one-quick-shot-run]]

Time complexity O(n log n + n · T) hai aur extra space O(T) hai.

Aam galti: Shot ke bina plan banakar use baad me jodna. Shot ye badal deta hai ki kaun se janwar apne samay ke layak hain.

**Jab knapsack me order matter kare, to pehle do padosiyon ko swap karke order dhoondo.**
