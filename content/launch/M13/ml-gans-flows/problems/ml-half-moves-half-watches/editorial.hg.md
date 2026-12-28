## Samasya

**Rows ko coupling layers ke stack mein aage chalao aur log-determinant nikalo, aur doosri rows ko exact peeche chalao.**

```text
Input         Output
1             1.000000 6.297443 0.500000
1 1 2 1 0.5   1.000000 1.213061
0 0
0 0
50 50
0 2
0 0
0 1
1 2
1 5
```

Coordinate 1 e ki power 0.5 se scale hota hai aur 3 se shift. Wapsi mein pehle shift 3 hatta hai, phir wahi scale.

## Samasya samjho

- `X` aage jaata hai aur `Y` peeche; ye alag rows hain.
- Dekhna aur hilna har agli layer mein badal jaata hai.
- `logdet` sabhi layers par sum hai, aur sirf hilne wale coordinates ka.

> **Note:** Tanh ko kabhi ulta nahi karna padta. Sirf seedha scale aur shift ulta hota hai.

## Hal tak pahuncho

### Example 1: do numbers, do layers

Cap 1 lo, koi scale nahi, aur shift dekhne wale number ke barabar. (2, 3) se layer 0 mein 2 waisa hi rehta hai aur 3 + 2 = 5 banta hai. Layer 1 mein 5 waisa hi rehta hai aur 2 + 5 = 7 banta hai, to result (7, 5) hai. Peeche layer 1 se 7 - 5 = 2 milta hai, phir layer 0 se 5 - 2 = 3.

**Kyun ye example?** Layer 0 ko pehle ulta karne par 5 - 7 = -2 aata hai, isse dikhta hai ki order zaroori hai.

### Brute force

Har row, layer aur hilne wale coordinate ke liye dekhne wale numbers ko loop mein jodo. 20 numbers ki 3000 rows aur 12 layers par ye kai million dheeme steps hain.

### Optimal

Mask se hilne wale columns ko 0 karo aur poore batch ko `S` aur `T` se multiply karo. Dekhne wale columns ka log scale aur shift mita do, taaki scale 1 aur shift 0 unhe na chhede. Aage jaate hue multiply karo, shift jodo aur log scales `logdet` mein jodo. Peeche jaate hue wahi helper maujooda rows par lagao, aakhri layer se pehli tak.

## Code likho

Input padho, `run_stack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) L d^2) hai aur extra space O((n + m) d) hai.

Aam galti: Dekhne wale coordinates ke log scales ko mitana bhool jaana. Rows sahi dikh sakti hain jabki `logdet` galat hota hai.

**Layer jise nahi chhedti, wahi use wapas kholne ki chaabi hai.**
