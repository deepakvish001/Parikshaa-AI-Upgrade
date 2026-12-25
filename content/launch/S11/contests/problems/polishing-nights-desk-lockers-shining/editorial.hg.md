## Samasya

**Har inspector ke liye wo pehli raat nikaalo jab uski range ke kam se kam k lockers chamakne lagein.**

```text
Input   Output
6 3 3   1
2 3     -1
3 5     3
6 6
1 3 2
1 6 6
4 6 3
```

Locker 2 aur 3 raat 1 ko, locker 4 aur 5 raat 2 ko, aur locker 6 raat 3 ko pehli baar chamakte hain. Locker 1 kabhi nahi.

## Samasya samjho

- Chamakte locker ko polish karne se kuch nahi badalta.
- Inspectors ek doosre se alag hain.
- Jawab raat ka number hai, ya `-1`.

> **Note:** Jo locker kabhi nahi chamakta use raat `m + 1` de sakte ho.

## Hal tak pahuncho

### Example 1: paanch lockers, do raatein

Raat 1 me 1 se 2 aur raat 2 me 2 se 5 polish hote hain. Pehli raatein 1, 1, 2, 2, 2 hain. 1 se 5 wala inspector jise 3 chahiye, raat 2 ko sign karta hai, yaani teesri sabse chhoti value.

**Kyun ye example?** Isse dikhta hai ki chamakte lockers ki ginti sorted pehli raaton se padhi jaati hai.

### Brute force

Har range ko cell dar cell paint karo aur har inspector ki range sort karo. Ye karodon steps hain.

### Optimal

Har locker ki sirf pehli raat maayne rakhti hai. Har locker par agle feeke locker ka pointer rakho, path halving ke saath, taaki har locker ek hi baar paint ho. Phir inspector ko `a..b` me k-th sabse chhoti pehli raat chahiye. Wavelet tree ise bit dar bit deta hai: ginno range me kitno ka ye bit zero hai aur us hisaab se aadha chuno. Persistent segment tree ya parallel binary search bhi chalega.

## Code likho

Input padho, `firstNights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:polishing-nights-desk-lockers-run]]

Time complexity O((n + m + q) log m) hai aur extra space O(n log m) hai.

Aam galti: baad wali raat se pehli raat ko overwrite hone dena.

**Jab cheezein sirf ek baar on hoti hain, to time ko har cheez ka ek number bana do.**
