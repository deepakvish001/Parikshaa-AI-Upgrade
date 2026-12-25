## Samasya

**Har cable ke baad alag networks ki ginti print karo.**

```text
Input   Output
5 4     4
1 2     3
3 4     2
2 3     2
1 4
```

5 towers hain, to hum 5 se shuru karte hain. Cables 1-2, 3-4 aur 2-3 har baar do networks jodti hain, to 4, 3 aur 2 milta hai. Cable 1-4 pehle se jude towers ko jodti hai, to ginti 2 hi rehti hai.

## Samasya samjho

- Network un towers ka set hai jo seedhe ya doosron ke zariye jude hain.
- Bina cable wala tower bhi ek network hai.
- Har cable ke liye output ki apni line chahiye.

> **Note:** Ek cable ginti ko zyada se zyada 1 ghata sakti hai, aur tabhi jab wo do alag networks jode.

## Hal tak pahuncho

### Example 1: do chhote networks jo mil jaate hain

6 towers lo. Cable 2-5 se 5 networks. Cable 4-6 se 4. Cable 5-6 dono jodon ko chaar towers ke ek network me milati hai, to 3 networks bachte hain. Cable 2-4 usi network ke andar hai, to jawab 3 hi rehta hai.

**Kyun ye example?** Aakhri cable aise do towers ko jodti hai jo seedhe kabhi nahi jude the, phir bhi kuch nahi badalta.

### Brute force

Har cable ke baad poora map dobara ghoomo aur groups gino. Ye har cable par lagbhag n plus m steps hain, yaani worst case me billions.

### Optimal

Har tower ka parent pointer rakho, taaki har network ka ek leader ho. Ginti n se shuru karo. Cable aane par dono leaders dhoondo aur raaste chhote karo. Leaders alag hon to chhote network ko bade ke neeche lagao aur ginti ghatao. Har cable ke baad ginti print karo.

## Code likho

Input padho, `networkCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tower-networks-after-each-cabl-run]]

Time complexity O(n + m · α(n)) hai aur extra space O(n) hai.

Aam galti: har cable par 1 ghata dena, jisse merges ki jagah cables gini jaati hain.

**Groups ki ginti sirf asli merge par badalti hai.**
