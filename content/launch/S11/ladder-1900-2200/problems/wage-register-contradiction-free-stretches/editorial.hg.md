## Samasya

**Register lines ke wo stretches gino jo ek saath sach ho sakte hain.**

```text
Input   Output
3 4     7
1 2 5
2 3 1
1 3 6
3 1 2
```

Lines 1 se 3 milti hain. Starts 1, 2, 3 aur 4 se 3, 2, 1 aur 1 stretches, kul 7.

## Samasya samjho

- Stretch matlab lagatar lines.
- Lines tabhi takraati hain jab do bunkar pehle se jude hon aur naya difference alag ho.
- Ek hi bunkar wali line sirf `d = 0` par sach hai.

> **Note:** Sach stretch ka har hissa bhi sach hai.

## Hal tak pahuncho

### Example 1: ek clash jisme sabse purani line chahiye

Lines "1 ke paas 2 se 1 zyada", "2 ke paas 3 se 1 zyada", "3 ke paas 1 se 1 zyada". Teesri takraati hai kyunki pehli do ke hisaab se 1 ke paas 3 se 2 zyada hain. Line 1 se 2 stretches, line 2 se 2, line 3 se 1: kul 5.

**Kyun ye example?** Clash ke baad sirf sabse purani line hataani hai, saari nahi.

### Brute force

Har line se dobara shuru karke clash tak jodo. Ye lagbhag 4.5·10^8 line additions hain.

### Optimal

`end(l)` wo pehli line maano jo `l` se shuru karne par nahi jud sakti. Pehli line hataane se naya clash nahi banta, to `end` kabhi ghatta nahi. Beech wale start ka jawab lines ek ek jodkar nikaalo. Uske left wale starts ka end wahan tak hai, right wale ka wahan se, to har half ko apni ends ki range milti hai. Jo lines half ke har stretch me hain unhe recursion se pehle ek baar jodo aur baad me undo karo. Union-find me har node parent se difference rakhe, chhota bade ke neeche jude aur path compression na ho, to undo bas ek node reset karna hai.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wage-register-contradiction-fr-run]]

Time complexity O(m log m log n) hai aur extra space O(n + m) hai.

Aam galti: Clash par sab saaf karke galat line se naya shuru karna. Purani sahi lines kho jaati hain.

**Union-find purani line delete nahi kar sakta, par divide and conquer aisa bana deta hai ki use sirf add aur undo karna pade.**
