## Samasya

**Un tukdon ko gino jo `e` ya kam mehnat me lag jaate hain.**

```text
Input     Output
4 2       8
3 1 2 4
```

`3 1 2 4` me `e` = 2 hai. 3 wazan wali bori ko 1 aur 2 dono paar karne hain, kharch 3. Isliye `3 1 2` wale do tukde fail hain, aur 10 me se 8 bachte hain.

## Samasya samjho

- Sirf wahi jodi swap hoti hai jisme baayi bori strictly bhaari ho, aur theek ek baar.
- Isliye mehnat aise jodon ke halke wazan ka jod hai.
- Lambe tukde me purane saare jode rehte hain, to wo kabhi sasta nahi hota.

> **Note:** Window ke dono sire mehnat ko alag tarah badalte hain. Daayein ginti se, baayein total se.

## Hal tak pahuncho

### Example 1: aage ek bhaari bori

`5 2 2` lo aur `e` = 3. Window `5` ki mehnat 0. 2 jodne par 2. Agla 2 jodne par 2 aur, total 4, zyada hai. 5 hatao: halki boriyon ka total 4 hai, to mehnat phir 0.

**Kyun ye example?** Isse dikhta hai ki nikalti bori 5, 2 + 2 wapas leti hai, 5 + 5 nahi.

### Brute force

Har tukda lo aur uske andar har jodi milao. 50000 boriyon me ek arab se zyada tukde hain, ye khatam nahi hoga.

### Optimal

Har right end ke liye window rakho, baayein se jitni chhoti karni pade. Wazan par do Fenwick trees boriyon ki ginti aur total wazan rakhte hain. Daayein `v` aaye to har bhaari bori naya jodaa banati hai, to `v` guna wo ginti jodo. Jab tak mehnat `e` se upar hai, baayi bori `u` hatao aur `u` se halki boriyon ka total ghatao. Ab `left` se `right` tak har start achha hai, to `right - left + 1` jodo.

## Code likho

Input padho, `cheapStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:restack-stretch-within-effort-run]]

Time complexity O(n log M), M is the largest weight hai aur extra space O(M) hai.

Aam galti: barabar wazan ko ulta jodaa maan lena, ya mehnat 32 bit me rakhna.

**Pata karo ek bori kya jodti hai aur kya wapas leti hai, baaki window kar degi.**
