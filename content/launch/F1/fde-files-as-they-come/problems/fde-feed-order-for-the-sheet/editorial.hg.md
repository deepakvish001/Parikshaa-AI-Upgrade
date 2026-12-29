## Samasya

**Nested orders ko aisi table banao jisme har item ki ek row ho aur har raaste ka ek column.**

```text
Input
1
{"each": "items", "orders": [{"id": 71, "buyer": {"centre": "Rampur"}, "tags": ["urgent", "cash"], "items": [{"sku": "CF", "bags": 4}, {"sku": "MM", "bags": 1}]}]}

Output
{"columns": ["buyer.centre", "id", "items.bags", "items.sku", "tags"], "rows": [["Rampur", 71, 4, "CF", "urgent; cash"], ["Rampur", 71, 1, "MM", "urgent; cash"]]}
```

Order mein do items hain, isliye do rows hain. `buyer.centre`, `id` aur `tags` order se aate hain aur dono par ek jaise hain. `items.sku` aur `items.bags` item se aate hain.

## Samasya samjho

- Row ek item ke liye hai, ya aise order ke liye jisme koi item nahi.
- Columns poori sheet ke hain, isliye ant mein hi pata chalte hain.
- `None` ka matlab hai ki is row mein ye field nahi hai, ya mill ne `null` bheja.

> **Note:** Order ke apne numbers dohraaye jaate hain. Accountant `total` jaisa column jodegi to wo har item ke liye ek baar gina jaayega. Sheet dete waqt ye bata do.

## Hal tak pahuncho

### Example 1: do chhote orders

Order 1 `{"id": 1}` hai. Order 2 mein `id` 2 hai aur items `{"n": 5}` aur `{"n": 0}`. Row dicts hain `{id: 1}`, `{id: 2, items.n: 5}` aur `{id: 2, items.n: 0}`. Columns `id` aur `items.n` hain, aur pehli row ko doosre mein `None` milta hai.

**Kyun ye example?** Isme bina items ka order hai, der se aane wala column hai, aur ek 0 hai jo rehna chahiye.

### Brute force

Pehle saare raaste dhoondho aur phir har cell ko uske order ke upar se dekho. Sahi hai, par wahi objects har column ke liye dobara dekhe jaate hain.

### Optimal

Ek function likho jo value ko row dict mein rakhe: object use lambe naam ke saath dobara bulata hai, list ek cell banti hai, baaki sab seedha rakha jaata hai. Use bina items ke order par chalao. Har item ke liye, ya ek khaali item ke liye, us dict ki copy banao aur item usme daalo. Ant mein saari rows ke naam sort karo aur har row ko `get` se padho.

## Code likho

Input padho, `flatten` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: Header pehli row se lena. Tab tak chalta hai jab tak koi order aisa field na laaye jo pehle mein nahi tha, aur phir poora column gayab hota hai aur kisi ko pata nahi chalta.

**Pehle saari rows banao, phir columns tay karo.**
