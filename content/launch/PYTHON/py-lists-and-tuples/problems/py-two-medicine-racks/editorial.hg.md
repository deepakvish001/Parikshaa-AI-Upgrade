## Samasya

**Aisa grid kaise banate hain jismein har box apna alag box ho?**

```text
Input     Output
2 2 2     1 1
1 1 1 5   1 1
1 2 1 7   1:5 0:0
          1:7 0:0
          0:0 0:0
          0:0 0:0
```

Sample 1 mein shelf 1 box 1 ko batch 5 milta hai aur shelf 2 box 1 ko batch 7. Dono ka count 1 hai, aur doosri rack mein sirf zeros hain kyunki usme kuch nahi aaya.

## Samasya samjho

- `counts` mein numbers hain, `batches` mein lists; dono rows ki lists hain.
- Program boxes ko usi jagah badalta hai, isliye ek list ke do naam turant dikh jaate hain.
- Do calls mein kuch bhi shared nahi hona chahiye.

> **Note:** yahan trap do level par hai, rows aur box lists.

## Hal tak pahuncho

### Example 1: ek row se banayi shelves

`g = [[0] * 2] * 3` mein do zeros ki ek row hai aur uske teen references. `g[0][1] += 1` ke baad teeno shelves `[0, 1]` print karti hain. `[[]] * 2` ke saath bhi yahi hota hai: `boxes[0].append(4)` ke baad dono boxes mein 4 hai.

**Kyun ye example?** ye itna chhota hai ki ek change kai jagah dikhta saaf samajh aata hai.

### Brute force

Do nested loops jo har box ke liye `0` ya nayi list append karte hain. Sahi hai aur time bhi wahi, bas lines zyada.

### Optimal

Comprehension apni expression har round par dobara chalata hai, isliye `[[0] * c for _ in range(r)]` `r` alag rows banata hai. Lists ke liye dono level par comprehension lagao: `[[[] for _ in range(c)] for _ in range(r)]`. Function ke andar banao aur calls ke beech kuch bacha kar mat rakho.

## Code likho

Input padho, `build_rack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * c + q) hai aur extra space O(r * c + q) hai.

Aam galti: bahar ke level par star lagana, ya box lists ke liye `[[]] * c`; phir pehli delivery kai boxes mein dikhti hai.

**Star reference repeat karta hai, comprehension dobara banata hai.**
