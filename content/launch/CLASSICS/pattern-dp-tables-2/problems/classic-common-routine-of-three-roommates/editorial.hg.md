## Samasya

**Kaamon ki wo sabse lambi list batao, yaani uski length, jo teeno strings me kram se aati ho.**

```text
Input   Output
abc     2
acb
aabc
```

`ab`, `abc`, `acb` aur `aabc` teeno me hai. 3 lambai ki koi list teeno me nahi, isliye jawab 2 hai.

## Samasya samjho

- Kaamon ka kram wahi rehna chahiye, par wo paas paas hon zaroori nahi.
- Teeno strings me same list honi chahiye.
- Kuch common na ho to jawab 0 hai.

> **Note:** Pehle do strings ka hal nikaal kar phir teesri ko mat jodo. Do strings ki kai sabse lambi lists ho sakti hain, aur teesri sirf kisi ek me fit ho sakti hai.

## Hal tak pahuncho

### Example 1: do strings jinki kai sabse lambi lists hain

`abab`, `baba` aur `aaaa` lo. Pehli do me `aba` aur `bab` common hain, dono length 3. Teesri me sirf `a` hai, to `aba` se 2 milta hai aur `bab` se 1. Sahi jawab 2 hai, aur sirf `bab` rakhte to wo kho jaata.

**Kyun ye example?** Isse dikhta hai ki pehli do strings ka routine jaldi tay karne se sahi wala phenk diya jaata hai.

### Brute force

Pehli string ki har subsequence try karo aur baaki dono me check karo. 150 letters ki string ki 2^150 subsequences hoti hain, jo koi computer try nahi kar sakta.

### Optimal

Value pehle `i`, `j` aur `k` letters ka jawab hai. Agar teeno ke aakhri letters barabar hain, to har string se ek letter kam wali value lekar ek jodo. Nahi to teeno me se kam se kam ek aakhri letter bekaar hai, isliye kisi ek string ka ek letter chhodo aur teeno choices me sabse badi lo. Ye karib 3.4 million cells hain. Sirf `i` ki pichhli layer chahiye, isliye memory kam lagti hai.

## Code likho

Input padho, `commonRoutine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-common-routine-of-thre-run]]

Time complexity O(n · p · q) hai aur extra space O(p · q) hai.

Aam galti: teeno pairwise jawabon me sabse chhota le lena. Har pair alag list use kar sakta hai.

**Teeno me common matlab teen index wali table, har string ke liye ek.**
