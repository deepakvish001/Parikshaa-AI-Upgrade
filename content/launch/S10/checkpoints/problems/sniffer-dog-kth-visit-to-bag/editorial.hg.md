## Samasya

**Har sawal me bag p ki k-vi visit ka second nikaalo.**

```text
Input     Output
3         5
4 2 1 1   10
4 2 2 4   3
4 2 3 2
```

4 bags par ek chakkar 6 seconds ka hai. Start 2 se bag 2 offsets 0 aur 4 par milta hai, to 4th visit ek chakkar baad 6 + 4 = 10 par hai.

## Samasya samjho

- Start bhi ek sniff gina jaata hai.
- End bags ko ek chakkar me ek sniff milta hai, baaki ko do.
- Jawab karib 2 · 10^18 tak jaate hain, to 64 bits lo.

> **Note:** Dog har poore chakkar ke baad khud ko dohrata hai.

## Hal tak pahuncho

### Example 1: dog ke peeche wala bag

6 bags, start 4, bag 2 lo. Ek chakkar 10 seconds ka hai. Dog pehle upar jaata hai aur bag 2 ko neeche aate hue second 6 par, phir upar jaate hue second 8 par milta hai. Agla chakkar 16 aur 18 deta hai.

**Kyun ye example?** Yahan neeche wali visit pehle aati hai, jo bahut solutions me galat hota hai.

### Brute force

Second dar second chalna ek sawal me 2 · 10^18 steps le sakta hai.

### Optimal

Chakkar ke seconds ko 0 se 2(n − 1) − 1 number do: pehle upar, phir neeche. Start number s − 1 hai. Bag p, p − 1 aur 2(n − 1) − (p − 1) par hai, chakkar ke modulo me. Wait ke liye s − 1 ghatao modulo chakkar, repeat hatao aur sort karo. Ek ya do offsets hon, to (k − 1) ko us ginti se divide karke utne chakkar chhodo aur bacha offset lo. Ek bag alag case hai.

## Code likho

Input padho, `sniffTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sniffer-dog-kth-visit-to-bag-run]]

Time complexity O(1) per question hai aur extra space O(1) hai.

Aam galti: end bag ko do baar ginna.

**Jo walk dohraye, uska period aur andar ke offsets nikaalo.**
