## Samasya

**Transformer ko hisse ke kisi ghar par rakho taaki load guna doori ka sum sabse kam ho.**

```text
Input      Output
4 3        3 44
2 5 9 20   2 22
1 1 1 3
2 1 4
1 4 1
2 1 4
```

Loads 1, 1, 1, 3 ka total 6 hai. Aadha ghar 3 par poora hota hai, loss 44. Ek load badalne ke baad ghar 2 best hai, loss 22.

## Samasya samjho

- Loss har load guna chune hue ghar tak ki doori hai.
- Sawaalon ke beech loads badalte hain.
- Barabari me sabse baayan ghar.

> **Note:** Ginti se beech wala ghar ya average position jawab nahi hai, kyunki loads point ko kheenchte hain.

## Hal tak pahuncho

### Example 1: ek bhaari ghar

Ghar 10, 20, 30 aur 100 par, loads 1, 1, 1 aur 50. Bhaari ghar ke paas aadhe se zyada load hai, to transformer wahin lagta hai. Ek metre left khisakne par 3 units bachte hain aur 50 lagte hain.

**Kyun ye example?** Isse dikhta hai ki faisla doori nahi, load ka bantwara karta hai.

### Brute force

Hisse ke har ghar ko try karke loss jodo. Bade sawaalon me ye billion se kahin zyada steps hain.

### Optimal

Kisi ghar se ek metre right chalo. Loss me left ka load minus right ka load badlav aata hai. To jab tak left load total ke aadhe se kam hai, loss ghatta hai. Sabse baayan best ghar wo pehla hai jahan `l` se load ka do guna total tak pahunche. Loads ke Fenwick tree me target `l` se pehle ka prefix plus total ka aadha, upar round, hai, aur descent use dhoondhta hai. `w · p` ka doosra tree rakho. Left taraf ka loss `p[s] · W - S` hai aur right ka `S - p[s] · W`. Saare loads zero ho to jawab `l`.

## Code likho

Input padho, `transformerSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:transformer-spot-for-stretch-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: total load 0 ko na sambhalna, jahan search hisse se bahar ja sakti hai.

**Line par best point wahan hai jahan dono taraf aadha weight ho.**
