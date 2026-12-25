## Samasya

**Jeetne wale pehle kaat gino, aur unme sabse chhota jod batao.**

```text
Input           Output
8               1 8
1 1 1 1 1 1 2
```

Jod 1 se chhe shaakhayein nikalti hain, aur sirf jod 8 kaatne se unka XOR 0 hota hai.

## Samasya samjho

- Kaat jod aur uske upar ki har cheez hata deta hai.
- Jod 1 kabhi nahi kat sakta.
- Jawab ek ginti aur ek jod number hai.

> **Note:** Jeetne wala kaat value 0 wali bel chhodta hai.

## Hal tak pahuncho

### Example 1: ek do-mooha

Zameen wale jod par jod 2 lo, aur jod 2 par jod 3 aur 4. Jod 3 aur 4 value 0 wale patte hain, to jod 2 ki value 1 XOR 1 = 0 aur jod 1 ki value 1 hai. Sirf jod 2 kaatne se value 0 hoti hai. Jod 3 kaatne par jod 2 ki value 1 aur jod 1 ki 2 ho jaati hai.

**Kyun ye example?** Isse dikhta hai ki upar ka badlaav zameen tak aate aate badal jaata hai.

### Brute force

Bel ke har roop ko search karo, jo exponential hai. Har kaat ke baad values dobara nikaalna bhi karib 10^10 steps leta hai.

### Optimal

Shaakha ek tehni aur uske upar ka tree hai, value g + 1. Jod ki value uski shaakhaon ka XOR hai, aakhri jod se pehle tak nikaalo. Phir pehle jod se aakhri tak want[u] le chalo, yaani wo value jo u ko chahiye taaki root 0 ho. Bachche v ke liye baaki shaakhayein g[u] XOR (g[v] + 1) deti hain, to v ki shaakha ko wo XOR want[u] banna hai. Agar 0 banna hai to v kaatna jeetta hai. Warna v ko usse ek kam chahiye. Agar chahiye wali value -1 ho to upar kuch nahi jeet sakta.

## Code likho

Input padho, `winningSnips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jasmine-creeper-one-winning-sn-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf parent dekhna aur uske neeche ke jod bhool jaana.

**Har kaat try karne ke bajaaye chahiye wali value tree me neeche bhejo.**
