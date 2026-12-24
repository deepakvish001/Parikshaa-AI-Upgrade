## Samasya

**Dono orders rakhne wali sabse chhoti tape print karo, aur sabse chhoti tapes me se alphabetically pehli.**

```text
Input   Output
abc     abacd
bad
```

Orders abc aur bad hain. Wo `b` ya `a` share kar sakte hain, par dono ek kram me nahi, isliye 3 + 3 - 1 = 5 patches lagte hain. 5 patches wali tapes me abacd pehle aati hai.

## Samasya samjho

- Order rakhne ka matlab wo tape me kram se mile, gaps allowed.
- Pehle length dekhi jaati hai; alphabetical order sirf barabar length me faisla karta hai.
- Tape ka ek patch dono orders ke kaam aa sakta hai.

> **Note:** Table se mili pehli sabse chhoti tape hamesha sabse pehli nahi hoti, isliye choice dhyan se karni hai.

## Hal tak pahuncho

### Example 1: ek letter share karne wale orders

`qp` aur `rp` lo. Sirf `p` share ho sakta hai, to tape 3 patches ki hai: `qrp` ya `rqp`. Dono sabse chhoti hain. `q`, `r` se pehle aata hai, to jawab `qrp`.

**Kyun ye example?** Yahan do tapes ki length barabar hai, aur tie rule yahin kaam aata hai.

### Brute force

Har step par kisi bhi order ka agla patch aazmao aur sabse achhi poori tape rakho. Bina memory ke ye baar baar double hota hai, 1000 patches par bahut slow.

### Optimal

`need[i][j]` ko bache hue hisse, `a` ka `i` se aur `b` ka `j` se, ki sabse chhoti tape length maano. Ise ant se peeche bharo. Phir aage se chalo. Dono maujooda letters same hon to wo letter ek baar lo. Nahi to `a[i]` lene se `need[i+1][j]` aur `b[j]` lene se `need[i][j+1]` par pahunchte ho. Chhoti length lo; barabar ho to chhota letter. Isse tape ki har jagah sabse chhoti banti hai. Aakhir me doosre order ka bacha hissa jodo.

## Code likho

Input padho, `oneTape` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-one-tape-two-orders-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: tie me hamesha pehle order se lena, ya table ko peeche se chalna, jahan letter by letter tie rule nahi lagta.

**Sabse chhoti string chahiye to suffix ki lengths rakho aur faisla aage se karo.**
