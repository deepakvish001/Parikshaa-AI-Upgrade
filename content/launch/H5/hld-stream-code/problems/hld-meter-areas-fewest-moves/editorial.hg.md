## Samasya

**Workers ke aane-jaane ke baad partitions barabar baanto, aur jitne ho sakein utne apni jagah rehne do.**

```text
Input                                                Output
2                                                    moves 2 counts 3 3
asha bilal | asha bilal chitra asha bilal chitra     moves 2 counts 2 2 2
asha bilal devi | asha bilal bilal asha bilal asha
```

`chitra` ke paas 2 partitions the aur wo ja chuki hai, isliye 2 moves se bacha nahi ja sakta, aur 2 kaafi hain. `devi` ko barabari ke liye 2 chahiye, isliye 2 uske paas jaane hi hain.

## Samasya samjho

- Move ka daam hai: naya worker us partition ka purana data load karta hai aur tab tak readings ruki rehti hain.
- Barabari ginti tay kar deti hai: 11 partitions aur 4 workers par wo 3, 3, 3 aur 2 hai.
- Kise kaunsi ginti mile, ye tay nahi hota, aur moves wahin bachte hain.

> **Note:** Jis partition ka koi maujood worker nahi, wo hamesha move hai, chahe tum kuch bhi karo.

## Hal tak pahuncho

### Example 1: badi ginti kise mile

5 partitions, `asha` ke paas 1, `bilal` ke paas 3 aur 1 kisi ke paas nahi. Ginti 3 aur 2 hai. `asha` ko 3 mile to `bilal` ek chhodta hai: 2 moves. `bilal` 3 rakhe to sirf bina worker wala partition move hota hai: 1 move.

**Kyun ye example?** Dono ant balanced hain, par ek ka daam dugna hai.

### Brute force

Har mumkin list aazmao. 3 workers aur 7 partitions par ye 2187 hain, 50 workers aur 300 partitions par poori zindagi kam pad jaayegi.

### Optimal

Jis worker ke paas `h` the aur ab ginti `c` hai, wo zyada se zyada dono me se chhota rakh sakta hai. Badi ginti sirf us worker ka fayda karti hai jiske paas chhoti ginti se zyada hain, isliye paas ke partitions ki ginti se sort karo aur badi ginti pehle walon ko do. Phir `old` par ek baar chalo: har worker apni ginti bharne tak partitions rakhta hai. Jo bacha wo theek utna hai jitni khaali jagah, isliye use kisi bhi kram me baant do.

## Code likho

Input padho, `share` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + w log w) hai aur extra space O(p + w) hai.

Aam galti: Partition `p` ko `p` modulo workers ki ginti wale worker ko de dena. Ye balanced aur chhota hai, par ek worker ke aate hi lagbhag har partition haath badalta hai aur poora group load karne ruk jaata hai.

**Pehle tay karo kise kitne milenge, phir har kisi ko wo rakhne do jo usme aata hai.**
