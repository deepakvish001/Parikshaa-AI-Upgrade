## Samasya

**Helpers ke seemit paise se sabse buri lateness ko jitna ho sake chhota karo.**

```text
Input     Output
3 4       1
4 4 2 5
5 7 3 2
3 9 1 1
```

Bina helpers ke lots 4, 9 aur 12 par khatam hote hain, to sabse buri lateness 3 hai. Teen rupaye me do sahi jagah ke minute aate hain aur wo 1 ho jaati hai.

## Samasya samjho

- Kisi lot ka minute bachane se us lot aur baad wale har lot ko fayda hai, pehle wale ko kabhi nahi.
- Paisa ek saanjha budget hai, minute har lot ke apne seemit hain.
- Sab time par ho sake to jawab 0 hai.

> **Note:** Truck time wala kram kisi bhi length ke liye best hai, isliye minute khareedne se kram nahi badalta.

## Hal tak pahuncho

### Example 1: do lots, pehla sasta

Lots (4 minute, due 4, 3 tak bachao, daam 1) aur (4 minute, due 6, 3 tak bachao, daam 100) lo, 3 rupaye ke saath. Doosra 8 par khatam hota hai. Pehle par 2 minute 2 rupaye me khareedo to dono time par hain, jawab 0.

**Kyun ye example?** Late lot doosra hai, par minute pehle se lene chahiye.

### Brute force

Har lot ke bachaye minutes ki har value aur har kram try karo. Das lots par hi ye laakhon plans guna laakhon kram ho jaata hai.

### Optimal

Truck time ke kram me tolo. Lateness `L` maano; lot `i` ko `d[i] + L` tak khatam hona hai. Kram me chalo, har lot ka offer daam wale min-heap me daalo, aur limit paar hote hi sabse saste offer se khareedo. Der se khareedna safe hai: heap ka har offer abhi wale aur baad wale sab lots ki barabar madad karta hai. Bada `L` kabhi mehenga nahi hota, to us par binary search karo.

## Code likho

Input padho, `leastLate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hired-hands-budget-least-late-run]]

Time complexity O(n log n log(Σt)) hai aur extra space O(n) hai.

Aam galti: poore din ke sabse saste minute khareedna. Baad me tulne wala lot pehle wale ki madad nahi kar sakta.

**Paisa tabhi kharch karo jab limit toote, aur ab tak ke sabse saste offer par.**
