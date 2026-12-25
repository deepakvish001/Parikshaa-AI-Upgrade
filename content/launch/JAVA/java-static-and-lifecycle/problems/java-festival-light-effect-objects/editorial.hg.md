## Samasya

**Ek method aise effect objects kaise de jo har ek apna rule maane aur apni yaad rakhe?**

```text
Input       Output
6           105
M rise 5    110
M rise 5    105
U 1 100     25
U 1 100
U 2 100
C 2 1 2 0
```

Light 2 ko chhoone se pehle light 1 do baar use hoti hai, 105 aur 110 deti hai, jabki light 2 105 se shuru hoti hai. Chain mein value 0 pehle 15 aur phir 25 banti hai.

## Samasya samjho

- `kind` rule chunta hai, `k` banate waqt fix ho jaata hai.
- `rise` aur `echo` ki yaad ek object ki apni hai.

> **Note:** ek chain mein same object do baar ho to do baar use hota hai.

## Hal tak pahuncho

### Example 1: do echo lights

`k = 2` wali do `echo` lights banao. Pehli ko 8 par use karo: wo 2 deti hai aur 8 yaad rakhti hai. Doosri ko 6 par use karo: wo bhi 2 deti hai, kyunki uski yaad alag hai. Ab pehli ko 1 par use karo: wo 8 deti hai.

**Kyun ye example?** shared yaad hoti to aakhri step mein 6 aata.

### Brute force

Kind, `k`, count aur pichhli value arrays mein rakho aur har use par lamba `if` likho. Chalta hai, par rules aur data door door ho jaate hain.

### Optimal

`make` ke andar har kind ke liye `new Effect() { ... }` return karo. Body `apply` ko override karti hai. Wo parameter `k` padh sakti hai, kyunki `k` kabhi nahi badalta. Counter ya pichhla `x` usi body mein field banta hai, isliye `make` ki har call ek naya banati hai.

## Code likho

Ek `Effects` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * m) hai aur extra space O(q) hai.

Aam galti: counter ko `Effects` ke `static` field mein rakhna, jisse saari rise lights ek saath ginti hain.

**Factory se aaya har object apni state ka maalik hona chahiye.**
