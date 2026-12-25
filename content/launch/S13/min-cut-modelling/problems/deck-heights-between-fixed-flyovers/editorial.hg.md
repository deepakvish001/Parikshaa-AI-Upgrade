## Samasya

**Free decks ki oonchaiyan aise chuno ki saare ramps ka kharch milkar sabse kam ho.**

```text
Input              Output
7 6                30
0 2 5 7 10 -1 -1
1 6 2 1
3 6 1 1
6 5 3 2
2 7 1 2
7 4 1 1
6 7 1 1
```

Dono free decks oonchai 5 par hon to total 30 hai. Gaps ki lambai 2, 3, 2 aur 3 hai, aur unme ek centimetre ka kharch kam se kam 2, 3, 4 aur 3 hai. To koi chunaav 4 + 9 + 8 + 9 = 30 se kam nahi ho sakta.

## Samasya samjho

- `-1` free deck ka nishaan hai; `0` ek asli oonchai hai.
- Ramp jab `u` se `v` upar chadhta hai to `up` deta hai, aur jab neeche utarta hai to `down`.
- Oonchaiyan `10^9` tak hain, to unhe ek ek karke nahi dekh sakte.

> **Note:** Upar aur neeche ke daam alag hain, to ramp ki direction matter karti hai.

## Hal tak pahuncho

### Example 1: 0 aur 6 ke beech ek line me do free decks

Ramps ka daam dono taraf har centimetre par 2, 9 aur 3 hai. 6 lambai ka ek gap hai. Sabse sasta cut 2 daam wala ramp hai, to total 12 hai: dono free decks 6 par hain.

**Kyun ye example?** Jab dono decks 0 par hain, jiska kharch 18 hai, tab akela ek deck hilane se kharch badhta hai.

### Brute force

Har deck ke liye 16 kaam ki oonchaiyan bhi lo, to 300 free decks ke `16^300` chunaav hain.

### Optimal

Kharch ko step by step gino. Ramp x se x + 1 wale step ka paisa tab deta hai jab uska theek ek sira uske upar ho. To har step upar fixed decks aur neeche fixed decks ke beech ek cut hai. Ek gap ke saare steps me wahi fixed decks hain, to ek minimum cut guna gap ki lambai kaafi hai. Upar jaate hue kam decks upar rehne par majboor hain, to cuts ek doosre ke andar chune ja sakte hain aur asli oonchaiyan dete hain.

## Code likho

Input padho, `cheapestDecks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:deck-heights-between-fixed-fly-run]]

Time complexity one minimum cut for each gap between neighbouring built heights, at most 15 hai aur extra space O(n + m) hai.

Aam galti: sirf gap ke do siron wale decks fix karna. Uske upar aur neeche ke saare bane hue decks ginti me hain.

**Numbers ka farq cuts ka jod hai, har step ke liye ek.**
