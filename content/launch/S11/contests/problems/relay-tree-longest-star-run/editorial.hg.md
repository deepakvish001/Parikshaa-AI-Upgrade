## Samasya

**Tree ke har node ke liye uske subtree ki values me lagataar integers ka sabse lamba block nikaalo.**

```text
Input       Output
5           4 2 1 1 1
4 2 5 3 3
1 1 2 2
```

Station 2 ke subtree me values 2 aur 3 hain, 2 ka run. Poore tree me 2, 3, 4 aur 5 hain, 4 ka run.

## Samasya samjho

- Subtree ke set me uske saare children ke sets hote hain.
- Dohrayi value ek hi baar ginti hai.
- Alag children ki values node ki apni value ke bina bhi run jod sakti hain.

> **Note:** Insert karne se run kabhi nahi toot-ta.

## Hal tak pahuncho

### Example 1: Do runs ko jodna

Set me 10, 11 aur 13 hain, to runs 10..11 aur 13 hain. Length 2, 10 aur 11 par rakhi hai. Ab 12 aata hai. 11 par khatam run ki length 2 hai aur 13 se shuru run ki 1, to naya run 4 ka hai, jo 10 aur 13 par likha jaata hai.

**Kyun ye example?** Ye dikhata hai ki sirf run ke do siron par sahi length chahiye.

### Brute force

Har subtree jama karke sort karna lambi line par n square hai, ek arab se zyada steps.

### Optimal

Parents se pehle children lo. Sabse bade child ka set le lo aur node ki value aur baaki children ki saari values daalo. Value dobara tabhi dalti hai jab wo kam se kam dugne bade set me pahunchti hai, to O(n log n) inserts hote hain. Insert x-1 aur x+1 padhta hai aur do sire likhta hai. Jawab bade child ke jawab se shuru hokar sirf badhta hai.

## Code likho

Input padho, `longestRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:relay-tree-longest-star-run-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: Dohrayi value phir daalna, ya best ko sirf node ki apni value par badalna.

**Sabse bada child dobara use karo aur sirf chhoton ki keemat do.**
