## Samasya

**Har nikaale gaye frame ke baad batao kitne padosi jodon ka colour same hai.**

```text
Input       Output
5 4         2 1 0 0
7 3 7 7 3
2 4 1 3
```

Reel 7 3 7 7 3 se shuru hoti hai. Frame 2 hatane par do 7 judte hain aur ginti 2 ho jaati hai. Agle cuts 7 hatate hain jab tak sirf alag frames bachte hain.

## Samasya samjho

- Cut ke number original frames ke hain.
- Frame hatne par uske dono padosi aapas me chipak jaate hain.
- Kinaare wale frames ka sirf ek padosi hota hai.

> **Note:** Colour 0 kabhi use nahi hota, to dono siron par colour 0 ka sentinel kisi asli frame se match nahi karta.

## Hal tak pahuncho

### Example 1: ek cut jo naya match banata hai

Colours 4 9 4 lo aur frame 2 kaato. Pehle koi joda match nahi karta. Purane jode 4-9 aur 9-4 jaate hain, naya joda 4-4 aata hai, to jawab 1.

**Kyun ye example?** Hatane ke baad ginti badh bhi sakti hai, isliye naya joda chhootna nahi chahiye.

### Brute force

Array se frame hatao aur poori reel dobara scan karo. 100000 frames aur 100000 cuts me ye karib 10^10 steps hain.

### Optimal

Har frame ke liye `left` aur `right` arrays rakho, dono siron par khaali sentinels ke saath. Shuru me ek baar matching jode gino. Kaate gaye frame x ke padosi a aur b hon, to a-x aur x-b match karte the to ghatao, a-b match kare aur dono asli frames hon to jodo, phir a aur b ko aapas me link karo.

## Code likho

Input padho, `matchingJoins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:film-reel-cut-and-join-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: padosi ko x-1 aur x+1 samajhna, jabki wo pehle hi kat chuke ho sakte hain.

**Removal sirf padosiyon ko chhoota hai, to dobara ginne ki jagah jawab update karo.**
