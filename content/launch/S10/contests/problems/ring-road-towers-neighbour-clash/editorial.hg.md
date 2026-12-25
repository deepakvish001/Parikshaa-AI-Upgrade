## Samasya

**Kam se kam towers retune karne ki ginti batao taaki ring par koi do padosi ek channel par na hon.**

```text
Input           Output
7               2
5 5 8 8 8 2 5
```

Ring ko tower 3 se padho: hissa 8 8 8, phir 2, phir 5 5 5. Aadhe 1, 0 aur 1 hain.

## Samasya samjho

- Road gol hai, to aakhri aur pehla tower padosi hain.
- Retune hue tower ko naya channel de sakte ho, to naya clash kabhi nahi banta.
- Sirf ek channel wale hisse ke andar ke towers matter karte hain.

> **Note:** Naye channel free hain, isliye alag hisse ek doosre par asar nahi daalte.

## Hal tak pahuncho

### Example 1: jod ke upar wala hissa

Channels 2 2 3 4 2. Aakhri tower aur pehle do channel 2 par hain, yaani 3 ka ek hissa. Use ek visit chahiye, tower 1 par.

**Kyun ye example?** Line samjho to 2 aur 1 ke hisse dikhenge. Yahan tab bhi 1 aata hai, par 3 aur 3 ke hisse 3 ki jagah 2 de dete.

### Brute force

Visit wale towers ka har set try karo. 2 ki power n sets hote hain, to sirf kareeb 20 towers tak chalega.

### Optimal

L barabar towers ke hisse me L - 1 clash jodiyan hain, aur ek visit zyada se zyada 2 theek karti hai. Har doosre tower par jaane se L / 2 visits lagti hain, to yahi best hai. Aise tower se shuru karo jiska channel pichle se alag ho, taaki koi hissa na toote. Aisa tower na ho to poori ring ek channel ki hai: odd ring ko ek visit zyada, (n + 1) / 2, aur akele tower ko kuch nahi.

## Code likho

Input padho, `minRetunes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-road-towers-neighbour-cla-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: bhool jaana ki tower n tower 1 se laga hai.

**Ring par pehle wo jagah dhoondo jahan kaatna safe ho.**
