## Samasya

**Tape ke wo stretches gino jinhe teenon niyam mita sakte hain.**

```text
Input    Output
6 4      5
LRRLLR
```

`LRRLLR` me RR aur LL seedhe mitte hain, aur RRLL, LRRL aur poori tape bhi.

## Samasya samjho

- Chaalein letters daal bhi sakti hain, to seedha greedy se mitana kaafi nahi.
- Stretch uske shuru aur ant se tay hota hai.
- `m` kam se kam 3 hai.

> **Note:** Bahut bade `m` me block kaam nahi aata, sirf barabar jode cancel hote hain.

## Hal tak pahuncho

### Example 1: length teen wala block

m = 3 aur stretch `RLRLRL` lo. L x ko -x banata hai aur R x ko 1 - x. Inhe ek ke baad ek lagao, to RL har number ko ek hi step khiskata hai. Teen aise step 3 jodte hain, jo modulo 3 me 0 hai. To poora stretch kuch nahi karta, aur mit sakta hai.

**Kyun ye example?** Isse dikhta hai ki block wala niyam ek shift ke zero par lautne ki baat hai.

### Brute force

Har stretch ka action m se chhote har number par aazmao. Ye lagbhag n squared guna m hai, n = 200000 par bekaar.

### Optimal

`L` ko action `x → -x` aur `R` ko `x → 1 - x` modulo `m` padho. `LL`, `RR` aur block kuch nahi karte, to koi chaal string ka action nahi badalti. `m` kam se kam 3 ho to same action wali strings ek doosre me badli bhi ja sakti hain: barabar padosi hatane ke baad string alternate karti hai, aur wo kuch na kare tabhi jab poore blocks se bani ho. To stretch tabhi mitta hai jab uska action identity ho, yaani usse pehle aur baad ke prefix ka action same ho. Action ek sign aur ek shift hai. Map se barabar wale gino, total 64-bit me.

## Code likho

Input padho, `countErasable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:balance-tape-stretches-that-er-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: stack se barabar jode cancel karna aur block bhool jaana.

**Jab chaalein daal bhi sakti hain, to wo dhoondo jo kabhi nahi badalta.**
