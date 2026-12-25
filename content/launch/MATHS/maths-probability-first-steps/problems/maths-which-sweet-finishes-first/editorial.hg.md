## Samasya

**Har tray ke liye har mithai ke sabse pehle khatam hone ka chance nikalo.**

```text
Input   Output
2       332748118 332748118 332748118
1 1 1   332748118 332748118 332748118
2 2 2
```

Sample 1 me teeno dheriyan barabar hain, to symmetry se har ek ka chance 1/3 hai.

## Samasya samjho

- Pieces bina wapas daale nikalte hain, to poora khel saare pieces ka ek random order hai.
- Theek ek mithai pehle khatam hoti hai, to teeno values ka jod 1 hai.
- Values modulo 998244353 print hote hain.

> **Note:** Chhoti dheri zyada baar pehle khatam hoti hai, par uske size ke ulte anupaat me nahi.

## Hal tak pahuncho

### Example 1: 1, 2 aur 1 pieces wali tray

`a = 1`, `b = 2`, `c = 1` lo, `S = 4`. Order kaju, barfi, peda: aakhri peda 1/4, phir kaju aur barfi me aakhri barfi 2/3, to 1/6. Order kaju, peda, barfi: aakhri barfi 2/4, phir peda kaju ke baad 1/2, to 1/4. Kaju total 5/12. Barfi ka 1/6 aur peda ka 5/12.

**Kyun ye example?** Dheriyan barabar nahi hain, to dono orders alag numbers dete hain; ek ko double nahi kar sakte.

### Brute force

Har mithai ke kitne pieces bache, iski table rakho. Sahi hai, par sabse bade size par 10^18 states hain.

### Optimal

Poora order pehle se tay maan lo. Khatam hone ke order kaju, barfi, peda ke liye aakhri piece peda hona chahiye, chance `c/S`; sirf kaju aur barfi me aakhri barfi, chance `b/(a+b)`. Barfi aur peda badal kar dusra order jodo. Inverse Fermat power se lo, to har tray par lagbhag 120 multiplications.

## Code likho

Input padho, `firstToFinish` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-which-sweet-finishes-fir-run]]

Time complexity O(t · log M) hai aur extra space O(1) hai.

Aam galti: aakhri piece ki jagah pehle nikle piece ke baare me sochna.

**Jab sawaal ho ki pehle kya khatam hoga, to random order ko peeche se dekho.**
