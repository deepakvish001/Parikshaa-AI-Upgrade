## Samasya

**Har city mein gino kitne users ne view kiya, order aur time ke andar cart aur pay tak pahunche, aur pay bata view do.**

```text
Input          Output
1              kota 2 1 1 0.5000
3 6 10         puri 0 0 0 NaN
ravi kota
sita kota
tara puri
ravi 0 view
ravi 20 view
ravi 25 cart
ravi 30 pay
sita 5 view
sita 5 cart
```

`kota` mein do users ne view kiya. Sirf `ravi` ki sahi chain hai, jo doosre view se shuru hoti hai. `puri` mein koi viewer nahi, to rate NaN.

## Samasya samjho

- Order zaroori hai, aur barabar minute order nahi hota.
- Window us view se shuru hoti hai jo chain shuru karta hai, koi bhi view.
- Bina viewer wali city ki bhi row hoti hai.

> **Note:** user ek hi baar gina jaata hai, chahe uski kitni bhi chains ho.

## Hal tak pahuncho

### Example 1: doosra mauka

w = 4 lo, views 1 aur 10 par, cart 8 par, doosra cart 11 par aur pay 13 par. View 1 se agla cart 8 hai, 7 baad: late. View 10 se agla cart 11 aur agla pay 13 hai, view ke 3 baad. User pay tak pahunchta hai.

**Kyun ye example?** sirf pehla view dekhne se ye chhoot jaata.

### Brute force

Har view ko har cart aur har pay ke saath try karo. Hazaron events wale user par ye bahut slow hai.

### Optimal

Fixed view ke liye sabse pehla baad wala cart sabse zyada pays chhodta hai, aur sabse pehla baad wala pay best hai. `merge_asof` har user ke liye time mein theek agli row deta hai. Views se carts aur carts se pays jodo, window se filter karo, `isin` se users mark karo, aur user table ko city se group karo taaki chup users aur cities bache rahein.

## Code likho

Input padho, `city_funnel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e log e + u log u) hai aur extra space O(e + u) hai.

Aam galti: sirf ye dekhna ki teeno steps hain, unka order nahi.

**Aage ki taraf chain banao, phir events nahi, log gino.**
