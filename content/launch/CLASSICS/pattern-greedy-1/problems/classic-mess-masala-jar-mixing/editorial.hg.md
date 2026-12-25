## Samasya

**Batao ki kuch jar milane par, har jagah bada level lekar, theek target level ban sakte hain ya nahi.**

```text
Input   Output
4       YES
5 7 6
5 2 1
3 7 2
9 7 6
1 4 6
```

Jar 3 ka namak 9 hai jabki target namak 5 hai, to wo mix ka hissa kabhi nahi ho sakta. Baaki teen jar milkar namak 5, mirch 7 aur khatta 6 dete hain.

## Samasya samjho

- Mix teeno jagah par alag-alag bada level leta hai.
- Milane se level badh sakta hai par ghat nahi sakta.
- Akela ek jar use karna bhi allowed hai.

> **Note:** Jo jar target ke barabar ya neeche rehta hai, use extra daalne se koi nuksan nahi.

## Hal tak pahuncho

### Example 1: ek level jo sirf kharab jar ke paas hai

Target (6, 6, 6) aur jar (6, 2, 1), (3, 6, 2), (2, 3, 6), (7, 6, 6). Aakhri jar ka namak 7 hai, to use hatao. Baaki teen se (6, 6, 6) banta hai, to YES. Teesra jar na hota to khatta sirf 2 tak jaata aur jawab NO hota.

**Kyun ye example?** Isme hatane wala jar bhi dikhta hai aur do se zyada jar ki zaroorat bhi.

### Brute force

Jaron ka har group milao aur compare karo. 30000 jaron ke liye groups 2 ki power 30000 hain, bahut zyada.

### Optimal

Level ek baar target se upar gaya to neeche nahi aata. Isliye jo jar kahin bhi target se upar hai, wo bekaar hai. Baaki har jar daalna safe hai, kyunki wo mix ko sirf target ki taraf le jaata hai. To saare safe jar milao aur result ko target se compare karo. Ek pass, `O(n)`.

## Code likho

Input padho, `canReach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-masala-jar-mixing-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf ye check karna ki har target level kahin milta hai, bina dekhe ki wahi jar doosri jagah zyada strong to nahi.

**Jab operation sirf upar le jaata hai, to jo hadd paar kare use phenko aur baaki sab lo.**
