## Samasya

**Jab function ko items ka type pata hi na ho, to array ka hissa left kaise ghumayein?**

```text
Input         Output
4 2           20
10 20 30 40   10
tea 5         20 10 30 40
oil 2         tea:5 oil:2 rice:9 salt:1
rice 9
salt 1
W 1 4 1
W 2 4 2
```

Sample 1 mein pehla turn 10 ko aage se peeche le jaata hai. Doosra turn sirf jagah 2 se 4 chhoota hai, isliye jagah 1 par 20 rehta hai aur jagah 2 par 10 aata hai.

## Samasya samjho

- Wahi do functions 4 byte ke weight aur 16 byte ke crate dono ke liye chalne chahiye.
- `k` ek arab tak hai, isliye sirf `k % n` maayne rakhta hai.
- Turn sirf jagah `l` se `r` ko badalta hai.

> **Note:** ek item bas `size` bytes ki ek lagatar line hai.

## Hal tak pahuncho

### Example 1: paanch items do se ghume

1 2 3 4 5 lo aur `k` barabar 2. Pehle do ulto: 2 1 3 4 5. Baaki teen ulto: 2 1 5 4 3. Paanchon ulto: 3 4 5 1 2. Yahi row do jagah left khisak gayi.

**Kyun ye example?** har item sirf do baar hila, aur kuch bhi doosre array mein copy nahi hua.

### Brute force

Padosi items swap karke segment ko ek step left khiskao, aur ye `k % n` baar karo. 2000 ke segment aur 2000 ke paas `k % n` par ek turn mein chaalis lakh swaps, aur saare turns mein aath arab.

### Optimal

`void *` ko `unsigned char *` banao, to item `i` `base + i * size` par shuru hota hai. `swapBytes` do items ko ek ek byte badalta hai, jisme fixed size ka temporary array nahi chahiye. Phir pehle `k % n` items ulto, baaki ulto, aur sab ulto. Har turn ke swaps segment ki length ke aas paas hote hain.

## Code likho

Input padho, `rotateLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: swap mein ek fixed type ka temporary variable lena; bade item ka sirf ek hissa hilta hai.

**`void *` ke saath diya hua size hi tumhari poori jaankari hai, to use poora istemal karo.**
