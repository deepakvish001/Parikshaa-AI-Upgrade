## Samasya

**1 se n tak ki dooriyon wali n jodiyan sabse chhoti shelf par rakho.**

```text
Input     Output
4         8
2 1 4 3   3 1 4 1 3 4 2 2
```

Dooriyan 4, 2, 3, 1 jagah 1-5, 2-4, 3-6 aur 7-8 par jaati hain. Saari 8 jagah use hoti hain.

## Samasya samjho

- Input sirf batata hai ki kis jodi ki doori kya hai.
- `L` kam se kam `2n` hai, kyunki `2n` khilone hain.
- Khaali jagah kahin bhi ho sakti hai.

> **Note:** Sahi shelf ko mirror karne se saari dooriyan bani rehti hain.

## Hal tak pahuncho

### Example 1: n = 2

4 jagah par saari jagahon ka sum 10 hai. Doori 1 aur doori 2 ka sum 3 hai. Agar left khilonon ka sum `x` hai, to right walon ka `x + 3`, yaani `2x + 3 = 10`. Koi poora `x` nahi milta, to 4 jagah kaafi nahi. 5 jagah par 1-3 aur 4-5 ho jaata hai.

**Kyun ye example?** Yahi ginti har `n` ka faisla karti hai.

### Brute force

Sabse badi doori ko pehle har khaali jagah par rakho aur atakne par wapas jao. Chhote `n` par ye fast hai, baad me bahut badh jaata hai. Isse pattern dekho.

### Optimal

Aam taur par `2x + n(n + 1) / 2 = n(2n + 1)`. Iska poora solution tabhi hai jab `n` modulo 4 me 0 ya 1 ho. Baaki ke liye kam se kam `2n + 1` jagah chahiye. Shelf banane ke liye jodiyan ek centre ke around rakho: jagah `c - 1, c + 1`, phir `c - 2, c + 2`, dooriyan 2, 4, 6 deti hain, aur do jagahon ke beech wala centre odd dooriyan. Ek bada nest ek parity ki saari dooriyan leta hai, do chhote nests doosri parity ki zyadatar, aur 3 se 5 akeli jodiyan gaps bharti hain. Har remainder modulo 4 ka ek table hai. Bahut chhote `n` search se aate hain.

## Code likho

Input padho, `twinShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:twin-toys-on-the-shortest-shel-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: shelf par jodi ke number ki jagah doori print karna.

**Parity se bound lo, chhoti search se pattern dekho, phir formula ko kai n par check karo.**
