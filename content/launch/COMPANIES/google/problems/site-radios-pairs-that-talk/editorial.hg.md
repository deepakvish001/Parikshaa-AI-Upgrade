## Samasya

**Aise radio jode gino jo ek doosre tak pahunchte hain aur kam se kam `d` door hain.**

```text
Input   Output
5 2     3
7 5
1 6
3 2
4 9
7 0
```

Sorted positions 1, 3, 4, 7, 7 hain aur reach 6, 2, 9, 5, 0. Jode 1 aur 3, 1 aur 4, aur 4 aur 7 (reach 5) teeno sharton par pass hote hain. Reach 0 wala radio kabhi nahi ginta, to jawab 3 hai.

## Samasya samjho

- Dono reach ko doori dhakni chahiye, to chhoti reach faisla karti hai.
- `d` se kam doori kabhi nahi ginti, chahe dono reach badi hon.
- Radios ek hi position par ho sakte hain aur kisi bhi kram me aate hain.

> **Note:** 150000 radios me 11 billion se zyada jode ho sakte hain, to unhe ek-ek karke nahi dekh sakte.

## Hal tak pahuncho

### Example 1: beech me ek chhoti reach

d = 3 lo aur radios 0, 5, 8 par jinki reach 8, 4, 9 hai. Jode 0 aur 5 ki doori 5 hai, par reach 4 kam hai. Jode 0 aur 8 ki doori 8 hai, jo 8 aur 9 ke andar hai, to ginta hai. Jode 5 aur 8 ki doori 3 hai, 4 aur 9 ke andar aur d se kam nahi, to ginta hai. Jawab 2.

**Kyun ye example?** Isse dikhta hai ki door wala joda baat kar sakta hai jabki paas wala nahi, to padosiyon ki seedhi window kaafi nahi.

### Brute force

Saare jode check karo. Ye 11 billion se zyada checks hain; bahut tight loop ke liye bhi bahut slow.

### Optimal

Position se sort karo aur har jode ko uske daayein radio `j` par gino. Baaye saathi `i` ke liye teen baatein chahiye: position kam se kam `x[j] − r[j]`, zyada se zyada `x[j] − d`, aur `x[i] + r[i]` kam se kam `x[j]`. Aakhri do left se right sweep me samay par tike hain. Radio `d` peeche ho to on hota hai, aur sweep `x[i] + r[i]` paar kare to off. `d` se kam reach wale radio kabhi on nahi hote. Sorted jagahon par Fenwick tree on radios rakhta hai, aur ek range count `j` ke saathi deta hai. Har radio ek baar judta aur hatta hai.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:site-radios-pairs-that-talk-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sirf ek reach check karna, ya jahan reach ya doori theek barabar ho wahan `<` lagana.

**Jo shart sweep me kisi point par khatam hoti hai, wo ek add aur baad me ek remove hai.**
