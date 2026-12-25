## Samasya

**Repeat par chal rahi playlist me second t par baj raha gaana batao.**

```text
Input       Output
5 55        5
3 5 2 4 6
```

Ek round 20 seconds ka hai, to second 55 teesre round ka second 15 hai, aur gaana 5 second 15 se 20 tak chalta hai.

## Samasya samjho

- `d[i]` ek gaane ki length seconds me hai.
- Seconds 1 se gine jaate hain, to second 1 gaana 1 ka pehla second hai.
- `t` 10^12 tak ho sakta hai, jo 32-bit number me nahi aata.

> **Note:** List kabhi rukti nahi aur kram nahi badalta, to har round pehle round ki copy hai.

## Hal tak pahuncho

### Example 1: teen chhote gaane

Lengths 2, 3, 1 lo aur t = 14. Ek round 6 seconds ka hai. (14 - 1) % 6 = 1, 0 se ginte hue. 1, 2 se chhota hai, to gaana 1 baj raha hai.

**Kyun ye example?** Do poore rounds ek saath gayab ho jaate hain, aur sirf ek chhota number rakhna padta hai.

### Brute force

Gaane ek ke baad ek bajao aur har length t se ghatao. Ek hi gaana 1 second ka ho aur t = 10^12 ho, to 10^12 steps lagte hain.

### Optimal

Saari lengths jodo, ye ek round hai. `r = (t - 1) % total` us second ki apne round me jagah hai, 0 se gini hui. Gaana 1 se shuru karo. Jab tak `r` abhi wale gaane ki length se chhota na ho, use ghatao aur aage badho. Jahan ruko wahi jawab hai.

## Code likho

Input padho, `songAt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:playlist-on-repeat-which-song-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `t % total` likhna. Round ke aakhri second par ye 0 deta hai aur gaana n ki jagah gaana 1 batata hai.

**Jab kuch repeat hota ho, to sirf remainder rakho.**
