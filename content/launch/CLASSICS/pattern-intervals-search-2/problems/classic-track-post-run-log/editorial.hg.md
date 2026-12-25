## Samasya

**Sorted alag integers ki list ko runs ki sabse chhoti list ki tarah likho.**

```text
Input           Output
6               3
3 4 5 8 10 11   3..5
                8
                10..11
```

Posts 3, 4, 5 me har baar 1 ka fark hai, to wo `3..5` hain. Post 8 ka list me koi padosi nahi. Posts 10 aur 11 `10..11` hain. Kul 3 runs bante hain.

## Samasya samjho

- List pehle se sorted hai aur koi number repeat nahi hota.
- Run jitna ho sake lamba hona chahiye, isliye do runs kabhi chhoote nahi.
- Do numbers wala run bhi `..` se likha jaata hai.
- `n = 0` ho to jawab sirf `0` hai.

> **Note:** Numbers poori 32-bit range use karte hain, isliye `posts[i] + 1` wala step dhyan se karo.

## Hal tak pahuncho

### Example 1: negative numbers aur aakhir me akela number

Posts -4, -3, 1, 6, 7, 8, 20 lo. Shuru -4 se. Agla number -3 hai, ek zyada, to aage badho. -3 ke baad 1 aata hai, to `-4..-3` likho. Number 1 akela hai. Phir 6, 7, 8 milkar `6..8` bante hain. Aakhri number 20 list khatam hone par likha jaata hai. Log me 4 runs hain.

**Kyun ye example?** Isme zero se neeche ka run hai, beech me akela number hai aur bilkul aakhir me akela number hai, jo aasani se chhoot jaata hai.

### Brute force

Har number ke liye poori list me usse ek chhota number dhoondo, taaki pata chale ki run yahan shuru hota hai, aur ek bada number, taaki pata chale ki yahan khatam hota hai. 50000 posts par ye arabon comparisons hain.

### Optimal

List sorted hai, isliye run padosiyon ka ek block hai. Abhi wale block ka index `start` rakho. Index `i` par block tab khatam hota hai jab `i` aakhri index ho ya `posts[i + 1]`, `posts[i] + 1` na ho. Tab `start == i` ho to ek number likho, warna `first..last`, aur `start = i + 1` karo. Har number ek hi baar dekha jaata hai.

## Code likho

Input padho, `shortLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-track-post-run-log-run]]

Time complexity O(n) hai aur extra space O(1) besides the answer hai.

Aam galti: 32-bit integers ke saath `posts[i + 1] - posts[i] > 1` likhna. 2147483647 se bada gap negative ban jaata hai aur door ke do runs chipak jaate hain.

**Sorted list me run theek wahin khatam hota hai jahan agla number ek zyada nahi hota.**
