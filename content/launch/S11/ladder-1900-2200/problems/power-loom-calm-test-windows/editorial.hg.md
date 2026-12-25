## Samasya

**Har hisse `l..r` aur limit `x` ke liye aas-paas wale looms ke wo blocks gino jinme har vibration `x` ya usse kam hai.**

```text
Input       Output
5 2         6
2 1 4 1 1   2
1 5 2
2 4 1
```

Pehle sawaal me looms 1, 2, 4 aur 5 shaant hain. Wo length 2 ke do blocks banate hain, aur har block me 3 windows hain, to jawab 6 hai.

## Samasya samjho

- Loom kisi sawaal ke liye shaant hai jab `v[i] ≤ x`.
- Hisse ke andar length `m` ka sabse bada shaant block `m(m+1)/2` windows deta hai.
- Jawab 5 billion ke paas ja sakta hai, isliye 64 bit chahiye.

> **Note:** Jo block `l..r` se bahar nikalta hai, uske sirf andar wale looms gine jaate hain.

## Hal tak pahuncho

### Example 1: do blocks, ek kata hua

Vibrations 1 1 1 9 1 aur sawaal `2 5 5` lo. Shaant blocks looms 1-3 aur loom 5 hain. Hissa loom 2 se shuru hota hai, to pehle block ke sirf loom 2 aur 3 gine jaate hain, yaani 3 windows. Loom 5 se 1 aur. Jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki ginne se pehle kinaare wala block kaatna padta hai.

### Brute force

Har sawaal ke liye hisse par chalo aur har loom par abhi ka run length jodo. Ye 2.5 billion steps tak jaata hai.

### Optimal

Sawaalon ko `x` se aur looms ko vibration se sort karo. Sawaal se pehle har wo loom on karo jiska `v[i] ≤ x` hai. Naya loom apne left aur right ke runs ko jodta hai. Disjoint set har run ke kinaare rakhta hai, aur Fenwick tree har run ke pehle loom par `m(m+1)/2` rakhta hai. Sawaal me `l` wala run aur `r` wala run haath se kaato, aur beech ke saare runs Fenwick tree se lo.

## Code likho

Input padho, `calmWindows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:power-loom-calm-test-windows-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: ye bhool jaana ki dono kinaaron ke runs hisse ke bahar tak ja sakte hain.

**Agar looms sirf on hote hain to runs sirf judte hain: sawaalon ko aise sort karo ki ye sach ho.**
