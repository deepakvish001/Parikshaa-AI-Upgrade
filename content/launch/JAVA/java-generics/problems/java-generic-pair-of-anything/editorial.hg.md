## Samasya

**Koi bhi do types ke liye ek pair class kaise likhein?**

```text
Input        Output
2 4          (500, chaat)
chaat 500    no
toys 500     (toys, 500)
flip 1       (chaat, open)
same 1 2     (chaat, 500)
mix 2 1
tag 1 open
```

`(chaat, 500)` ko flip karne par `(500, chaat)` milta hai. Records ke naam alag hain, to `same` no kehta hai. Aakhri line record 1 ko bina badle dikhati hai.

## Samasya samjho

- `flip` aur `tag` sirf naya pair print karte hain; record sirf `set` badalta hai.
- Barabar matlab dono values barabar.

> **Note:** ulte pair ka type `Pair<B, A>` hai, to compiler types ka order check karta hai.

## Hal tak pahuncho

### Example 1: nayi second value

`(kulfi, 7)` se shuru karo. `flip()` `(7, kulfi)` banata hai aur pehle pair ko chhedta nahi. `withSecond("cold")` `(kulfi, cold)` banata hai, jiska type ab `Pair<String, String>` hai.

**Kyun ye example?** second ka type badla, jo sirf naye type argument wala naya object kar sakta hai.

### Brute force

Naam count ke liye ek class, count naam ke liye doosri aur naam word ke liye teesri likho. Fields aur methods wahi hain, sirf types alag.

### Optimal

Class ko do type parameters `A` aur `B` do aur do `final` fields rakho. `flip` unhe naye `Pair<B, A>` mein ulta rakhta hai. `withSecond` apna `<C>` declare karta hai, kyunki nayi second value kisi bhi type ki ho sakti hai. `equals` `instanceof Pair<?, ?>` check karta hai, kyunki run time par type arguments pata nahi hote, aur dono fields `equals` se compare karta hai.

## Code likho

Ek `Pair` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `==` se compare karna, jo chhote counts par sahi lagta hai aur 500 par ya input se padhe naamon par fail hota hai.

**Class mein do khaali jagah, aur har badlav ke liye naya object.**
