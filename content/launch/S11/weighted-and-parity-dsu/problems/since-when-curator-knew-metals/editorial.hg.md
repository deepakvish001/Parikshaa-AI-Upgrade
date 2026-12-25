## Samasya

**Har sawaal ke liye batao ki do coins ka relation kis diary line se fix hua, aur wo kya hai.**

```text
Input     Output
4 9       unknown
1 1 2 1   4 different
2 1 3     1 different
1 3 4 0   3 same
1 2 3 0   4 different
2 1 4
1 1 3 0
2 1 2
2 3 4
2 1 3
```

Line 1 coins 1 aur 2 ko jodti hai, aur line 3 coins 3 aur 4 ko. Line 4 in dono groups ko jodti hai, to coins 1 aur 4 ka relation line 4 se pata hai.

## Samasya samjho

- Do coins ka relation tabhi pata hota hai jab accepted results unhe jodte hain.
- Ek baar pata chala relation badalta nahi, isliye pehla time saaf hai.
- Print hone wala number har diary line ko ginta hai, sawaalon ko bhi.

> **Note:** Ignore hua result odd number of "different" wala cycle banata, isliye wo kuch nahi jodta.

## Hal tak pahuncho

### Example 1: do pairs jo baad me jude

Line 1 kehti hai 5 aur 6 alag hain, line 2 kehti hai 7 aur 8 alag hain, line 3 kehti hai 6 aur 8 same hain. Coins 5 aur 7 line 3 se pata hain, aur same hain, kyunki do differences cancel ho jaate hain. Coins 5 aur 6 abhi bhi line 1 se pata hain.

**Kyun ye example?** Pair 5, 6 dikhata hai ki group ke sabse naye join ka time jawab nahi hai.

### Brute force

Har sawaal ke liye graph line by line dobara banao aur har step ke baad search karo. Ye billion steps se bahut upar hai.

### Optimal

Union by size wala parity union-find rakho, bina path compression ke. Do roots judte hain to neeche wala root apni parity aur line number rakhta hai. Tree ki height lagbhag 16 se zyada nahi hoti, aur upar jaate hue line numbers sirf badhte hain. Sawaal par us coin ko upar le jao jiske edge ka number chhota hai. Dono milen to aakhri use hua number wahi pehli line hai jab wo jude, aur raaste ki parities same ya different batati hain. Jise hilana hai wo root ho to dono jude nahi hain.

## Code likho

Input padho, `sinceWhen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:since-when-curator-knew-metals-run]]

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: Aadat se path compression lagana. Relation sahi milta hai par times mit jaate hain.

**Bina compression wala union-find tree history ka record hai: path ka sabse bada stamp hi connect hone ka pal hai.**
