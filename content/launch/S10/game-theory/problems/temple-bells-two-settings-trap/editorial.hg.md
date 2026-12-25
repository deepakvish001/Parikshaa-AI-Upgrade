## Samasya

**Wo settings gino jinme doosra khiladi jeetta hai, aur sabse chhoti print karo.**

```text
Input   Output
4       2
5 6     AAAB
3 1
2 4
7 4
```

Sirf AAAB aur BAAA ka XOR 0 hai, to ginti 2 hai.

## Samasya samjho

- Kabir pehle chalta hai, to Meera ko uske liye haari hui position chahiye.
- Sabse pehli alag ghanti par A, B se pehle.
- Ginti ek prime ke modulo me hai.

> **Note:** Nim position chalne wale ke liye tabhi haari hai jab XOR 0 ho.

## Hal tak pahuncho

### Example 1: teen ghantiyan

Ghantiyan (1, 2), (1, 2), (3, 0) lo. Sab A par XOR 3 hai. Ghanti 1 ya 2 badalne se 3 ka badlav, aur ghanti 3 se bhi 3 ka. To odd ginti me badlav chahiye. Sabse chhoti setting AAB hai.

**Kyun ye example?** Saare badlav barabar hain, to faisla aakhri ghanti tak ruk sakta hai.

### Brute force

Saari 2^n settings try karke XOR dekho. Ye 25 ghantiyon ke aas paas ruk jaata hai.

### Optimal

XOR 0 ho to Meera jeetti hai. need saare A values ka XOR hai. Ghanti i badalne se d = a XOR b judta hai, to d values ka aisa subset chahiye jiska XOR need ho. d values ko aakhri ghanti se pehli tak XOR basis me daalo, aur har element ki ghanti yaad rakho. Ghanti i ke baad wale elements theek un ghantiyon ke badlavon ka span hain. Ghanti 1 se chalo: need baad walon ke span me ho to A. Warna B lo aur d ko need me XOR karo. Ek bhi subset ho to aise subsets 2^(n - rank) hain.

## Code likho

Input padho, `setBells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-bells-two-settings-trap-run]]

Time complexity O(60 · n) hai aur extra space O(n) hai.

Aam galti: XOR chhota hote hi greedy se B chunna.

**Letters kram me tay karne ke liye bas ye pata chahiye ki baaki abhi kya bana sakte hain.**
