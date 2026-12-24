## Samasya

**Ek projector se sabse zyada kamao jise k baar tak shift kar sakte ho, har shift me ek shaam jaati hai.**

```text
Input        Output
5 1          37
10 9 1 1 1
2 1 8 9 9
```

Hall 1 se 10 aur 9, shaam 3 shift me jaati hai, aur hall 2 se 9 aur 9, kul 37.

## Samasya samjho

- Sirf projector wala hall kamaata hai.
- Pehli baar rakhna muft hai aur shift nahi gina jaata.
- Ek shift poori shaam le leta hai.

> **Note:** Har shaam zyada ameer hall me bhaagna shift aur shaam dono barbaad karta hai.

## Hal tak pahuncho

### Example 1: faayde bina shift

Ek shift lo, x = 5, 5, 5 aur y = 0, 8, 0. Hall 1 me ruk kar 15 aur hall 2 me 8 milta hai. Shaam 1 par shift ho nahi sakta. Shaam 2 par shift karne se 8 bhi chala jaata hai. Jawab 15 hai.

**Kyun ye example?** Badi rakam usi shaam hai jo shift me gum ho jaati.

### Brute force

Har shaam rukna ya shift karna try karo. 10000 shaamon par plans bahut zyada hain.

### Optimal

Shaam ke ant me bas hall aur shift ginti maayne rakhte hain. `one[u]` aur `two[u]` rakho, u shift ke baad hall 1 aur hall 2 ke best totals. Har shaam `one[u]` rukne (purana `one[u]` plus x) aur aane (purana `two[u - 1]`, bina kamaai) me bada hai. `two` ke liye bhi yahi. Bade u se chhote chalo taaki purani values padho. Jawab dono arrays ki sabse badi value hai.

## Code likho

Input padho, `mostEarned` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:projector-two-halls-dark-eveni-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: jis hall me abhi projector aaya uski aaj ki kamaai jod dena.

**Seemit cheez state me ek aur number hai.**
