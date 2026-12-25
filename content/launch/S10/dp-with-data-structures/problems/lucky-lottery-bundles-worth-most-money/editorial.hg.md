## Samasya

**Aise lucky bundles chuno jo overlap na karein aur unke tickets ki total price sabse zyada ho.**

```text
Input     Output
4 3       16
1 2 2 1
5 4 6 1
```

Tickets 1 aur 2 ek lucky bundle hain, aur tickets 3 aur 4 doosra. Dono ka XOR 3 hai, to saare tickets bik jaate hain.

## Samasya samjho

- Bundle numbers ke XOR se judge hota hai aur prices ke sum se paisa milta hai.
- Ticket chhodna free hai par kamai nahi deta.
- `k = 0` ho to har ticket bik sakta hai.

> **Note:** Shart XOR par hai aur inaam sum par. Dono ke liye alag prefix rakho.

## Hal tak pahuncho

### Example 1: ek ticket jise chhodna sahi hai

`x = 6, 3, 6`, `v = 5, 2, 5` aur `k = 6` lo. Teeno ka XOR 3 hai aur har padosi jodi ka XOR 5, dono lucky nahi. Ticket 1 akela aur ticket 3 akela bechne par 10 milte hain, aur ticket 2 counter par reh jaata hai.

**Kyun ye example?** Ek lamba bundle fail hota hai, aur best plan ek ticket chhodta hai. Sirf line ko kaatne wala plan ise miss karega.

### Brute force

Chhodne aur group karne ka har tarika try karo. Saare starts wala quadratic DP bhi karib 1.25 billion steps leta hai.

### Optimal

`p` prefix XOR aur `s` prefix price maano. Tab `best[i] = max(best[i−1], s[i] + max(best[j] − s[j]))`, un `j` par jahan `p[i] XOR p[j] ≥ k`. Har `p[j]` ko binary trie me daalo aur har node me uske neeche ki sabse badi value rakho. `p[i]` ke liye upar wale bit se chalo. Jahan `k` me 0 hai, ek branch pehle hi bada XOR deti hai: uska stored maximum lo aur doosri par chalo. Jahan `k` me 1 hai, sirf 1 dene wali branch bachti hai. Jis leaf par pahunche uska XOR `k` ke barabar hai.

## Code likho

Input padho, `bestSale` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lucky-lottery-bundles-worth-mo-run]]

Time complexity O(20 n) hai aur extra space O(20 n) hai.

Aam galti: leaf ko bhool jaana, jisse XOR theek `k` wale bundles chhoot jaate hain.

**Trie ek hi walk me "XOR kam se kam k wali keys me best value" bata deta hai.**
