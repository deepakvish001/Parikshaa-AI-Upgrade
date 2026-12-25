## Samasya

**Har talk ke liye batao ki saare miners kul kitne metre chalte hain, jab miners aur tunnel lengths dono badalte hain.**

```text
Input    Output
4 6      20
1 1 2    16
3 2 4
1 3 1
2 2 10
1 4 2
3 2
1 4 -1
3 3
```

Doosri talk me sirf do miners bache hain, ek cave 3 me aur ek cave 4 me. Pehla 0 chalta hai aur doosra 16.

## Samasya samjho

- `w` cave ke upar wale tunnel ka hai.
- Tunnel badalne se uske neeche wale sabka raasta badalta hai.
- Answers 10^15 ke paas ja sakte hain, to 64 bits lo.

> **Note:** Tunnel lengths badalti hain, to pehle se store ki hui distances turant galat ho jaati hain.

## Hal tak pahuncho

### Example 1: teen caves ki line

2 aur 3 metre ke tunnels caves 1, 2, 3 ko jodte hain. Cave 3 me 5 miners aur cave 1 me 1 hai. Cave 2 ki talk ke liye: way(2) = 2, saare ways = 5 × 5 + 0 = 25, shared ways = 5 × 2 = 10. To 6 × 2 + 25 - 2 × 10 = 17, aur sach me 5 × 3 + 2 = 17.

**Kyun ye example?** Isme talk ke dono taraf miners hain, to formula ka har hissa kaam aata hai.

### Brute force

Har talk ke liye miners wali har cave se upar chadho. Line me 50000 caves aur 40000 lines ho to ye billions of steps hain.

### Optimal

Cave 1 se way(a) lo, to walk = way(a) + way(v) - 2 × shared. Shared hisse ke liye ek heavy chain dekho. Miner chain me ek place `j` par judta hai, aur `j` tak ke tunnels use karta hai. Chain ke block ke liye `men`, `metres` aur `ways` rakho, yaani block ke andar uske miners ke metres. Do halves aise judte hain: `ways1 + ways2 + metres1 × men2`. Naye miners cave 1 tak har chain me ek leaf badalte hain; tunnel ek chain ka ek leaf badalta hai. Talk ke liye har chain ka shuru ka hissa `v` ki place tak lo, aur uski length ko baad me judne wale miners se guna karke jodo.

## Code likho

Input padho, `totalWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:total-walk-while-tunnels-chang-run]]

Time complexity 1.5 hai aur extra space O(n) hai.

Aam galti: tunnel badalne par chain update karna par saare ways ka sum nahi. Uska badhna us chain ke root ka badhna hai.

**Jab products ka sum dono taraf se badalta ho, to aisa merge rule dhoondho jo teeno numbers saath rakhe.**
