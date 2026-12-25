## Samasya

**Page ke wo hisse gino jo ulte-pulte letter keys par type kiya gaya slogan ho sakte hain, aur pehla start batao.**

```text
Input         Output
aba7          2 1
xyx7aca7qq7
```

Slogan `aba7` ka dhaancha hai "letter, doosra letter, pehla wala phir se, phir 7". Position 1 par `xyx7` aur position 5 par `aca7` ka yahi dhaancha hai.

## Samasya samjho

- Letters ka badlaav one-to-one hai, to barabar letters barabar rehte hain aur alag letters alag.
- Digits jaise hain waise hi milaaye jaate hain.
- Har place apna alag badlaav le sakta hai.

> **Note:** Saare badlaav try karna namumkin hai. String me wo cheez dhoondo jo letters badalne se nahi badalti.

## Hal tak pahuncho

### Example 1: chhote page par codes

`abab` ke codes 0, 0, 2, 2 hain. Page `cdcd` ke codes bhi yahi hain, to wo fit hai. Ab slogan `ab` aur page `xyx` lo, jiske codes 0, 0, 2 hain. Window `yx` ke codes 0 aur 2 hain, par 2 window se pehle ko dikhata hai, isliye use 0 padhte hain.

**Kyun ye example?** Isse ek hi jaal dikhta hai: page ka code kisi aise letter ko yaad rakh sakta hai jo window ke bahar hai.

### Brute force

Har start try karo aur dono maps letter by letter banao. 50000 barabar letters ka slogan aur 100000 ka page ho to 2 billion se zyada steps lagte hain.

### Optimal

Har letter ke liye pichhli copy tak ki doori likho, ya 0. Digits ko apne alag negative codes do. Barabar lambai ki do strings tabhi fit hain jab codes mil jaayein, bas bahar jaane wali doori ko 0 kar do. Ab ye aam matching hai. Jab `k` codes match hain aur agla page code `v` hai, to `v > k` hone par use 0 padho. Slogan par fall-back table isi niyam se banao, phir page scan karo.

## Code likho

Input padho, `findSlogan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-shuffled-keycaps-slogan-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: page ki kacchi doori milaana, ya digits ka bhi naam badal dena.

**Jab naam badal sakte hain, to letters nahi, dohraav ka pattern match karo.**
