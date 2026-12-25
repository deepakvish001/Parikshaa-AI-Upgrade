## Samasya

**Har standard, section aur snack ke saath plates ka total kaise nikalein?**

```text
Input        Output
1            3
4            6 A poha 1
6 B poha 2   6 B bun 1
6 A poha 1   6 B poha 5
6 B poha 3
6 B bun 1
```

Standard 6 section B ne `poha` do baar manga, 2 aur 3 plates, to us box mein 5 hain. Uska `bun` alag box hai, aur section A ek aur box.

## Samasya samjho

- Box teen values se milkar tay hota hai; koi ek badle to doosra box banta hai.
- `std` number hai, isliye 2, 10 se pehle aata hai.

> **Note:** sirf wahi combinations aate hain jo sach mein order hue.

## Hal tak pahuncho

### Example 1: do section aur ek snack

Orders lo 3 A bun 2, 3 B bun 1 aur 3 A bun 4. Keys (3, A, bun) aur (3, B, bun) hain. Pehli ko 2 aur 4 milakar 6, doosri ko 1. Sirf standard aur snack par group karte to 7 ka ek box banta aur sections kho jaate.

**Kyun ye example?** isse dikhta hai ki ek key chhootne par kya bigadta hai.

### Brute force

Ek dictionary rakho jiski key teeno values ka tuple ho, plates usme jodo, aur ant mein keys sort karo. Jawab sahi hai, par saara hisaab tumhe apne loop mein rakhna padta hai.

### Optimal

`groupby` columns ki list leta hai aur har alag combination ka ek group banata hai. `plates` ka sum har box ka total deta hai. Result pehli key se, phir doosri, phir teesri se sorted hota hai, har ek apne type mein. `as_index=False` keys ko multi-level index ki jagah normal columns banata hai.

## Code likho

Input padho, `kitchen_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: keys ko ek text jaise `10 A bun` mein jodna; text akshar dar akshar sort hota hai, isliye 10, 2 se pehle aa jaata hai.

**`groupby` ko list do, har key apna type aur apni jagah rakhti hai.**
