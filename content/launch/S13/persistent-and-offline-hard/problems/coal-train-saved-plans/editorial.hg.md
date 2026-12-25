## Samasya

**Har sawaal ke liye batao ki saved plan ke kitne sabse halke wagons `w` kg me aate hain.**

```text
Input   Output
8       2
2 0 5   2
2 1 3   0
1 2 4
5 3
4 4
6 3 8
6 5 8
6 1 4
```

Plan 3 me wagons 4, 5 aur 3 hain. 8 kg me lift 3 aur 4 leti hai. Plan 5 me 3 aur 5 hain, theek 8 kg. Plan 1 me sirf 5 hai, jo 4 kg se zyada hai.

## Samasya samjho

- Har order purane plan ko waisa hi chhodta hai, isliye plans tree ki tarah branch karte hain.
- Wagons ka order sirf baad me hatane ke liye zaroori hai, sawaal ke liye nahi.
- Barabar weight wale wagons me se kuch aa sakte hain aur kuch nahi.

> **Note:** Train ka weight 6 · 10^10 kg tak ho sakta hai, isliye sums ko 64 bits chahiye.

## Hal tak pahuncho

### Example 1: front wala wagon sabse purana hai

Back par 4, 9 aur 1 jodo: nodes 1, 2, 3, har ek pichhle ke neeche. Plan node 1 se node 3 tak ka path hai, top 1 hai. Front hatao: naya front wo node hai jo node 3 ke raaste par top ke theek neeche hai, yaani node 2. Path 2 se 3 me 9 aur 1 hain.

**Kyun ye example?** Kisi aur end ke liye parent par jaana sahi hai, par top node ko neeche jaana padta hai.

### Brute force

Poori trains copy aur sort karo. 30000 wagons aur 30000 sawaalon ke saath ye karib 10^9 steps hain.

### Optimal

Har naya wagon us end ke neeche ek tree node banta hai jise wo chhoota hai, isliye har plan ek path hai. Ghumane par ends badal jaate hain. End hatane par wo apne parent par jaata hai, ya top node ho to doosre end ki taraf ek kadam, jo jump pointers se O(log q) me milta hai. Har node ke paas weight ke hisaab se counts aur sums ka persistent tree hai. Dono ends ke trees jodo, top aur uske parent ke ghatao, aur neeche chalo: halka half aa jaaye to le lo, warna usi ke andar jao.

## Code likho

Input padho, `answerCage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coal-train-saved-plans-run]]

Time complexity O(q log q) hai aur extra space O(q log q) hai.

Aam galti: end ke saath top node ko move karna bhool jaana.

**Jo row sirf apne ends par badalti hai, uske versions ek badhte tree ke paths hain.**
