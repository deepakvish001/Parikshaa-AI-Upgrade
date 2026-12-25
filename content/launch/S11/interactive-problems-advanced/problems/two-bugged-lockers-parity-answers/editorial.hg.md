## Samasya

**Limit ke andar parity sawaalon se do bugged lockers dhundo.**

```text
Input    Output
1        3 6
10 3 6
```

10 lockers wale room me bugs 3 aur 6 hain, sawaal yahi nikaalte hain.

## Samasya samjho

- `ask` bugs ko sirf modulo 2 me ginta hai.
- `bit` argument sirf wo lockers rakhta hai jinke number me wo bit hai.
- Limit `n` ke bits ki ginti ka double hai, to lockers par scan namumkin hai.

> **Note:** Bit filter ke bina, dono bugs wali range khaali range jaisi hi dikhti hai.

## Hal tak pahuncho

### Example 1: do bugs jo ek bit me alag hain

8 lockers lo, bugs 5 aur 7 me. Wo sirf bit 1 me alag hain. Bits 0, 1, 2, 3 ke jawab 0, 1, 0, 0 hain, to XOR 2 hai. Bit 1 wale lockers me search karo: wahan akela bug 7 hai. Phir 7 XOR 2 se 5 milta hai.

**Kyun ye example?** Isse dikhta hai ki search se mila locker bada wala bhi ho sakta hai.

### Brute force

Har locker ko alag poochho. Ek room ke liye 10^9 tak sawaal, jabki limit 60 hai.

### Optimal

Saare lockers par ek bit wala sawaal tabhi 1 deta hai jab p aur q us bit me alag hon, to B sawaalon se p XOR q milta hai. Wo zero nahi kyunki p aur q alag hain. Ek set bit chuno. Us bit wale lockers me theek ek bug hai, to prefix ki parity us se pehle 0 aur uske baad 1 hai. Use zyada se zyada B sawaalon me binary search karo, aur pattern ke saath XOR karke dusra nikaalo.

## Code likho

Input padho, `findPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-bugged-lockers-parity-answ-run]]

Time complexity O(log n) questions per room hai aur extra space O(1) hai.

Aam galti: seedhi ranges se search karna, ya dono ko compare kiye bina mila hua locker pehle lautana.

**Jab do chhupi cheezein ek dusre ko cancel karein, to pehle aisi property dhundo jo unhe alag kare.**
