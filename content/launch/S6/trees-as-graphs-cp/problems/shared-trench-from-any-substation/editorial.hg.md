## Samasya

**Har sawaal me s se a aur s se b ke raaston ki shared trench ki lambai nikaalo.**

```text
Input   Output
6 4     3
1 2 3   4
2 3 4   12
2 4 5   0
1 5 2
5 6 7
1 3 4
3 4 6
6 3 4
5 5 1
```

Teesre sawaal me substation 6 hai. Dono raaste 6-5-1-2 jaakar joint 2 par alag hote hain, to 7 + 2 + 3 = 12 m share karte hain.

## Samasya samjho

- Substation har sawaal me badalta hai.
- Lambai trench ke metres me hai.
- Raaste `s` se alag disha me nikle to jawab 0.

> **Note:** `s`, `a` aur `b` ke beech ke teen raaste theek ek joint par milte hain.

## Hal tak pahuncho

### Example 1: side branch par substation

Line 1-2-3 lo, har cable 2 m, aur side cable 2-4 5 m. s = 4, a = 1, b = 3: raaste 4-2-1 aur 4-2-3 hain, dono 4-2 lete hain, 5 m. Formula se: (7 + 7 - 4) / 2 = 5.

**Kyun ye example?** Root joint 1 hai par substation kahin aur, to dikhta hai ki `s` par root karna zaroori nahi.

### Brute force

Har sawaal me `s` se search karke dono raaste milao. 30000 joints par 20000 sawaal karodon steps hain.

### Optimal

Joint 1 par ek baar root karo aur depth, doori aur 1, 2, 4, ... parents ke jumps rakho. Lowest common joint ke liye gehre wale ko uthao, phir jab tak alag hain dono ko jump karao. Phir `d(x,y)` teen baar lo aur aadha karo.

## Code likho

Input padho, `sharedTrench` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shared-trench-from-any-substat-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: joint 1 se dekhe common joint ko `s` se dekha hua maan lena.

**Tree me teen points ho to jodiyon ki dooriyan milne wale point ki har arm de deti hain.**
