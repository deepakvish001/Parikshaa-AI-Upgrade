## Samasya

**Alag tolion ke porters ke saare pairs me taakat ka k-va sabse chhota farak nikaalo.**

```text
Input         Output
4 3           6
10 13 14 20
1 2 1 2
```

Chaar allowed pairs ke farak 1, 3, 6 aur 10 hain, to teesra 6 hai.

## Samasya samjho

- Ek hi toli ka pair list me kabhi nahi aata.
- Barabar farak dobara aate hain, to `k` pairs ginta hai, alag values nahi.
- `-1` ka matlab allowed pairs `k` se kam hain.

> **Note:** Pairs karib `n*n/2` hain, to poori list banana bahut bada kaam hai.

## Hal tak pahuncho

### Example 1: ek line par do toliyan

Taakat 2, 4, 9 toli 1 me hai aur 5 toli 2 me. `x = 3` ke liye 3 tak ke saare pairs (2,4), (2,5), (4,5) hain, 9 wala koi nahi. (2,4) toli 1 ke andar hai, to 2 allowed pairs bachte hain.

**Kyun ye example?** Isse dikhta hai ki kya ghatana hai.

### Brute force

Har allowed farak nikaal kar list sort karo. 50000 porters par ye ek billion se zyada numbers hain.

### Optimal

Ek aasan sawaal poochho: kitne allowed pairs ka farak `x` tak hai? Ye ginti `x` ke saath sirf badhti hai, to jawab wo sabse chhota `x` hai jiski ginti kam se kam `k` ho. Sorted list me two pointers ek pass me paas wale pairs gin lete hain: har value ke liye left pointer tab tak badhao jab tak farak `x` tak na aa jaaye. Ye ek baar sab porters par karo, phir har toli ki apni sorted list par, aur ghata do. Saari toli lists milkar `n` values hain, to ek sawaal `O(n)` ka hai. `x` par 0 se sabse bade farak tak binary search karo. `-1` ke liye pehle allowed pairs ki total ginti dekho.

## Code likho

Input padho, `kthGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-gap-across-porter-gangs-run]]

Time complexity O(n log n + n log V), V is the largest weight hai aur extra space O(n) hai.

Aam galti: `-1` ka faisla cross-toli pairs ke bajaye `n*(n-1)/2` se karna.

**Jo pairs nahi chahiye unhe usi tarah gino, aur ghata do.**
