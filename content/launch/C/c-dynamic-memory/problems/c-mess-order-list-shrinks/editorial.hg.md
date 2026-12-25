## Samasya

**Badhne, chhoti hone aur memory lautane wali list kaise banate ho?**

```text
Input   Output
6       0 1 1 1
1 5     0 2 2 1
1 8     0 3 4 1
1 2     8 3 4 1
3 1     2 2 4 1
2       8 1 2 1
2       0
```

Teen push capacity 4 banate hain. Position 1 par 8 hai. Do pop ke baad ek order bachta hai, 4 ka chauthai, to capacity 2 ho jaati hai.

## Samasya samjho

- `size` orders ginta hai, `cap` jagahein.
- List ek block ki maalik hai, ya kisi ki nahi jab shuru se khaali ya free ho.

> **Note:** aakhri order pop karne par list mein order zero par jagah ek reh sakti hai.

## Hal tak pahuncho

### Example 1: upar aur neeche

6, 7, 8, 9, 10 push karo: capacity 1, 2, 4, 8 hoti hai. Teen baar pop karo: size 4, 3, 2 hota hai. Size 2 par, jo 8 ka chauthai hai, capacity 4 ho jaati hai. Agla push bina resize ke aa jaata hai.

**Kyun ye example?** isse dikhta hai ki chauthai par chhota karne se list baar baar upar neeche nahi hoti.

### Brute force

Sabse bade size ka fixed array wahi values rakh leta hai. Wo jagah waste karta hai aur memory lautana nahi sikhata.

### Optimal

Ek helper rakho jo di hui capacity par resize kare aur naya pointer save kare. `list_push` bharne par use call karta hai. `list_pop` pehle khaali list dekhta hai, block badalne se pehle value padhta hai, aur sirf chauthai par chhota karta hai. `list_get` position ko `size` se milata hai, `cap` se nahi. `list_free` block wapas karke pointer, size aur capacity ko khaali haalat mein le aata hai, to list dobara chal sakti hai.

## Code likho

Input padho, `list_push` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: aadhe par hi aadha karna, `size` ke bahar padhna, ya free ke baad `cap` chhod dena.

**Bharne par badhao, chauthai par ghatao, free par reset karo.**
