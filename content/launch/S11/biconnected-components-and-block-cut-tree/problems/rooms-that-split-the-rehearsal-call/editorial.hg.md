## Samasya

**Har list ke liye wo doosre kamre gino jinke lock hone se list ke do kamre alag ho jayen.**

```text
Input     Output
8 8 4     3
1 2       5
2 3       1
3 4       0
4 2
4 5
5 6
3 7
7 8
2 1 6
3 1 6 8
2 3 5
1 4
```

Kamre 1 aur 6 ke beech har raasta 2, 4 aur 5 se jata hai, aur koi doosra kamra zaroori nahi, to pehla jawab 3 hai.

## Samasya samjho

- Listed kamre kabhi nahi gine jaate.
- Kamra critical hai agar wo list ki kisi ek bhi jodi ko alag kare.
- Ek listed kamra ho to jawab 0.

> **Note:** Jodiyon ko jodoge to ek kamra kai baar gina jayega.

## Hal tak pahuncho

### Example 1: ek loop se nikli teen poonchh

Loop 1-2-3 lo, 1 par 4, 2 par 5 aur 3 par 6 lagao, aur list me 4, 5, 6 rakho. 1 lock karne se 4 kat jata hai, 2 se 5, 3 se 6. To jawab 3 hai, jabki kisi bhi do listed kamron ke raaste me teeno nahi.

**Kyun ye example?** Kai listed kamron ke critical kamre union hain, sum nahi.

### Brute force

Har shaam har unlisted kamre ko lock karke ek listed kamre se search karo. Ye q guna n searches hain, bahut slow.

### Optimal

Block-cut tree me cut room do listed kamron ko tabhi alag karta hai jab wo unke tree path par ho. To hume saare listed kamron wale sabse chhote subtree ke cut rooms chahiye. Cut rooms ko weight 1 do. Listed kamron ko tree ke DFS order me sort karo aur padosiyon ke beech path weights jodo, aakhri se pehle tak bhi. Subtree ki har edge do baar chali jati hai. Aadha karo, sabse upar wale node ka weight jodo, aur listed cut rooms ghatao. Har path ke liye ek lowest common ancestor chahiye.

## Code likho

Input padho, `splitRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rooms-that-split-the-rehearsal-run]]

Time complexity O(n + m + K log n), K is the sum of k hai aur extra space O(n + m) hai.

Aam galti: sabse upar wale node ko bhool jaana, jiski parent wali edge subtree me nahi.

**Tree me kai terminals hon to DFS order me unka chakkar lagao aur aadha karo.**
