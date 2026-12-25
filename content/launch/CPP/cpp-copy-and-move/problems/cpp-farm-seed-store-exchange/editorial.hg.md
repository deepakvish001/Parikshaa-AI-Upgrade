## Samasya

**Kaunsi class deep copy kare, fail hue assignment se bache aur bina copy ke swap kare?**

```text
Input     Output
2 3       3 10 12 2
2 5       7
3 10      3 30
1 1 2     3 33
3 1 0 7
5 1 0
```

Store 1 store 2 ki copy ban jaata hai, weights 10, 11, 12, aur arrays abhi bhi do hi hain. Phir sirf store 1 apni pehli bori ko 7 karta hai.

## Samasya samjho

- Fail hua assignment target ko pehle jaisa chhodna chahiye.
- Swap ka kharcha 1 bori aur 100000 bori ke liye same hona chahiye.

> **Note:** arrays ki ginti leak turant dikha deti hai.

## Hal tak pahuncho

### Example 1: fail hua assignment

Store A mein 5 aur 6 hain, store B mein 40. `A = B` pehle argument ke roop mein B ki copy banata hai. Agar wo request fail ho, to `operator=` shuru hi nahi hota aur A mein 5 aur 6 rehte hain. Agar chal jaaye, A copy se swap karta hai, ab 40 rakhta hai, aur 5 aur 6 wali copy function ke ant mein destroy ho jaati hai.

**Kyun ye example?** dono case mein na kuch khota hai na leak hota hai.

### Brute force

`SeedStore t = a; a = b; b = t;` se swap karo. Sahi hai par 30000 swaps mein har baar 100000 tak numbers wale teen arrays copy hote hain, bahut slow.

### Optimal

Copy constructor ek baar likho. `swap` ko friend likho jo size aur pointer badle. Phir `operator=` `SeedStore other` value se le aur usse swap kare. Har failure `other` banate waqt hoti hai, target ko chhune se pehle. Self assignment ke liye `if` ki zaroorat nahi.

## Code likho

Ek `SeedStore` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) a swap, O(n) a copy hai aur extra space O(k * n) hai.

Aam galti: pehle purana array free karna aur phir `new` bulana; `new` exception fenke to store pehle hi khali ho chuka hota hai.

**Pehle nayi cheez banao, phir swap karke andar lao.**
