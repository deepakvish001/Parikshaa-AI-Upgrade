## Samasya

**Teen traders ke wo groups gino jinki xor dooriyan aisa triangle banati hain jo flat nahi hai.**

```text
Input       Output
5           2
1 2 3 4 4
```

Teen alag numbers 7 tarikon se chune ja sakte hain, dono 4 alag gin kar. Groups 1, 2, 3, phir 1, 3, 4 aur 2, 3, 4 flat hain, kul 5. Do groups 1, 2, 4 bachte hain.

## Samasya samjho

- Rassiyan p, q aur p xor q hain.
- Barabar seal se 0 lambai ki rassi banti hai aur kabhi tent nahi.
- Traders gine jaate hain, numbers nahi.

> **Note:** Ek rassi kabhi baaki do ke jod se lambi nahi hoti. Khatra sirf barabari ka hai.

## Hal tak pahuncho

### Example 1: ek free bit

a = 1 aur c = 2 lo, bits me 01 aur 10. Dono bits me wo alag hain, to b do bits me kuch bhi ho sakta hai: 0, 1, 2, 3. a aur c ko hata kar 0 aur 3 bachte hain. To 1, 2, 0 aur 1, 2, 3 flat hain.

**Kyun ye example?** Isse dikhta hai ki beech wala number dono se chhota ya bada ho sakta hai.

### Brute force

Teen ke saare groups 100000 traders ke liye 10^14 se zyada hain. 4096 alag numbers bhi 11 billion groups dete hain.

### Optimal

p + q = (p xor q) + 2 · (p and q). To p + q strictly bada tabhi hai jab p aur q me ek common bit ho. p = a^b aur q = b^c ke saath ye wo bit hai jisme b akela hai. To har trader kisi bit me akela hona chahiye. Agar b kabhi akela nahi, to b me a aur c ki saari common bits hain. Do traders ek saath fail nahi ho sakte jab tak wo barabar na hon. To har jodi a, c ke liye is box ke b ghatao. Box ko base 3 me likho, digit = a ki bit + c ki bit. Saare boxes ki table digit-digit bharti hai: 1 par value = 0 par value + 2 par value.

## Code likho

Input padho, `ropeTriples` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-pegs-and-a-salt-seal-run]]

Time complexity O(n + 12 · 3^12 + V^2), V = 4096 hai aur extra space O(3^12) hai.

Aam galti: bhool jaana ki box me a aur c khud bhi hain, apni saari barabar seals ke saath.

**Xor aur sum ke beech ki inequality asal me common bits ka sawaal hai.**
