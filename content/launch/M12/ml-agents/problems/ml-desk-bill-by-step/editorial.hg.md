## Samasya

**Nikaalo ki helper ka har step kitne ka hai aur har tool kitne kharch ke liye zimmedar hai.**

```text
Input          Output
1              0.250000 0.104000 0.184000
3 2 1000 100   0.104000 0.434000
200 20 1000
50 30 40
220 500 10
1 0 1
```

Step 2 mein 1270 tokens padhe jaate hain. 1000 cache se aate hain, 20 rupaye per million, aur 270 naye hain, 200 par, aur 30 tokens likhe jaate hain, 1000 par: 0.02 + 0.054 + 0.03 = 0.104 rupaye.

## Samasya samjho

- Step apna hi jawab padhne ka daam kabhi nahi deta; agla step deta hai.
- Cached hissa is par tika hai ki pichhle step ne kitna padha, is par nahi ki ye step kitna padhta hai.
- Tool ka bill un steps ka bill hai jinme wo chala.

> **Note:** Tool ka lamba result apne step mein muft dikhta hai, par baad ka har step use dobara padhta hai.

## Hal tak pahuncho

### Example 1: haath se teen steps

Maano `start` 300 hai, `block` 200, aur har step 100 tokens jodta hai. Steps 300, 400 aur 500 padhte hain. Cached hain 0, phir 200 kyunki 300 mein ek poora block hai, phir 400 kyunki 400 mein do hain.

**Kyun ye example?** Doosra aur teesra step dono haal dikhate hain: ek block jo kat jaata hai aur ek jo theek fit hota hai.

### Brute force

Har step ke liye baatcheet dobara jodo. 20,000 steps par ye kareeb 200 million jod hain.

### Optimal

`out + res` ka running sum, ek jagah khiska kar aur `start` jod kar, batata hai ki saare steps kitna padhte hain. Ise ek baar aur khiskao, `block` ke multiples tak kaato, aur cached tokens mil gaye. Phir teeno daam seedhe array ke jod hain. Ant tak poore numbers rakho aur million se sabse aakhir mein divide karo. Tools ke liye group ka jod lo, jaise weights ke saath `np.bincount`.

## Code likho

Input padho, `desk_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + tools) hai aur extra space O(n + tools) hai.

Aam galti: `by_tool[tool] += bill` likhna. Tool kai baar chala ho to sirf uska aakhri bill bachta hai.

**Beeta hua hissa har step mein dobara khareeda jaata hai, isliye use chhota rakho.**
