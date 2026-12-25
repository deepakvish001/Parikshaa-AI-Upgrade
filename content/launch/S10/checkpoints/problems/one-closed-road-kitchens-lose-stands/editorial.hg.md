## Samasya

**Wo road batao jiske band hone se sabse zyada kitchen aur stand pairs alag hote hain.**

```text
Input     Output
7 8       5 4
KK.S.SS
1 2
2 3
3 1
3 4
3 5
5 6
6 5
6 7
```

Sirf roads 4, 5 aur 8 ka koi doosra raasta nahi. Road 5 2 kitchens ko 2 stands se alag karti hai, yaani 4 pairs.

## Samasya samjho

- Jis road ka doosra raasta ho wo kuch cut nahi karti.
- Bridge ke kisi bhi side kitchens aur stands ho sakte hain.
- Parallel roads ek doosre ko bachati hain.

> **Note:** Barabari me sabse chhota road number lena hai, walk me pehle mili road nahi.

## Hal tak pahuncho

### Example 1: ek chhoti line

Junctions `K K S` ko line me lo: roads 1-2 aur 2-3. 1-2 band karne se ek kitchen stand se alag hota hai, 1 pair. 2-3 band karne se dono kitchens alag hote hain, 2 pairs.

**Kyun ye example?** Isse dikhta hai ki sirf bridge hona kaafi nahi, dono side ke size bhi matter karte hain.

### Brute force

Har road band karke dobara search karo. Ye m baar n+m hai, billions of steps.

### Optimal

Depth first chalo aur har junction ko visit number do. Uske liye subtree se, aane wali road ke bina, sabse chhota pahunchne wala number rakho. Agar wo parent ke number se bada hai, to road bridge hai. Wapas aate hue kitchens aur stands jodo, aur k(S−s)+(K−k)s lagao.

## Code likho

Input padho, `worstRoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-closed-road-kitchens-lose-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: parent junction ki har road skip kar dena, jisse double road ek road ban jaati hai.

**Bridge graph ko subtree aur baaki me todti hai, to subtree counts se sab jawab mil jaata hai.**
