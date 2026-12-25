## Samasya

**Har load event ke baad trip hone wale transformers gino, beech beech me replacements ke saath.**

```text
Input      Output
4 5        1
5 8 3 10   1
1 1 4 4    1
1 1 2 3    0
2 3 6
1 2 4 3
1 1 4 3
```

Shuru me jagah 5, 8, 3, 10 hai. 4 units ke baad teesra negative: ek trip. Pehle do par 3 aur judne par pehla trip hota hai. Teesre ko jagah 6 ke saath badla jaata hai. Phir sirf doosra trip hota hai, aur aakhri event jagah 0 chhodta hai, jo chalta hai.

## Samasya samjho

- Sirf chaalu transformers load lete hain.
- Naya lagaya transformer load 0 se shuru hota hai.
- Poora bharna trip nahi hai.

> **Note:** Ginti sirf is event se hue trips ki hai.

## Hal tak pahuncho

### Example 1: teen transformers

Jagah 6, 2, 9. Sabme 3 jodo: jagah 3, -1, 6, ek trip aur doosra bahar. Sabme 4 jodo: jagah -1 aur 2, to pehla trip.

**Kyun ye example?** Isse dikhta hai ki walk sirf unhi transformers tak utarta hai jo trip hone wale hain.

### Brute force

Har event par range ka har transformer dekho, karib 1 billion steps.

### Optimal

Lazy ghatav wale tree me minimum jagah rakho. Cover hue node ka minimum kam se kam x ho to ghatao aur ruk jao. Warna neeche jao; is tarah pahunche leaf ka trip hota hai, 1 gino aur use bahut badi jagah do. Har lagaya transformer ek hi baar trip hota hai, to aise walks zyada se zyada n + q hain, har ek log n lamba.

## Code likho

Input padho, `tripCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:transformers-that-trip-under-l-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: upar ruke load ko push kiye bina leaf badalna. Tab purana load naye transformer par gir jaata hai.

**Jab har item sirf ek baar hat sakta hai, to har hatav tak utarna kul milakar sasta hai.**
