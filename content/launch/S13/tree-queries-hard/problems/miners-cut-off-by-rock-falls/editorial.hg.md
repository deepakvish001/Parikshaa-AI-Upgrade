## Samasya

**Gino ki kitne miners cave v tak chal kar aa sakte hain, jab poore raaste band aur saaf hote hain.**

```text
Input       Output
6 7         6
1 1 2 2 3   2
3 4         2
1 4 3       5
3 2         1
3 3
2 2 3
3 6
3 4
```

Patthar 4-2, 2-1 aur 1-3 ko band karte hain. To cave 2 ke saath sirf cave 5 bachti hai, aur cave 3 ke saath sirf cave 6. 2-1 aur 1-3 saaf hone ke baad sirf cave 4 akeli hai, baaki 5 saath hain.

## Samasya samjho

- Patthar raaste ki har tunnel band karte hain; ek baar saaf karne se wo khul jaati hai, chahe patthar kitni baar gire hon.
- Jis cave ki koi tunnel khuli nahi, wahan bhi uska apna miner hai.
- `u = v` se kuch nahi badalta.

> **Note:** Ek line 60000 tunnels badal sakti hai, to tunnels ko ek ek karke nahi chhoo sakte.

## Hal tak pahuncho

### Example 1: ek chain aur ek side line

Chain 1, 2, 3 hai, aur cave 4 side line ki tarah 2 se latki hai. Numbers 1, 2, 1 hain, kyunki cave 2 me cave 4 bhi hai. 3 se 1 band karo: numbers wahi rehte hain, sirf chain kat jaati hai. Cave 2 ke hisse me 2 miners hain. Ab 4-2 bhi band karo: cave 2 ka number 1 ho jaata hai.

**Kyun ye example?** Chain ke saath lambi giravat ek bhi number nahi badalti.

### Brute force

Har tunnel mark karo aur cave v se search karo. Ye 40000 guna 60000 steps tak hai.

### Optimal

Mine ko heavy chains me kaato. Har cave apne aap ko plus khuli side lines se aane walon ko rakhti hai. Raasta O(log n) side tunnels se nikalta hai, to bas utne hi numbers badalte hain; cave 1 tak upar jao, kyunki upar ki chains bhi in miners ko ginti hain. Chain me band stretches ko sorted cuts me rakho. Har line har tukde par zyada se zyada do cuts jodti hai, aur ek cut ek hi baar hatta hai. Meeting ke liye hisse ke top tak chadho, phir wahan ke khule tukde ke numbers jodo.

## Code likho

Input padho, `minersTogether` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:miners-cut-off-by-rock-falls-run]]

Time complexity O(n + q · log² n) hai aur extra space O(n) hai.

Aam galti: raaste ki sabse upar wali cave par ruk jaana.

**Har node par sirf wahi rakho jo side se aata hai, tab chain ke saath ka badlaav muft hai.**
