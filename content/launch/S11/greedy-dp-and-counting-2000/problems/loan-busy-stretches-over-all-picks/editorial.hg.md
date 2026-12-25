## Samasya

**`k` loans ke saare chunav par busy stretches ki ginti jodo.**

```text
Input   Output
3 2     5
1 2
3 4
7 8
```

Loan 1 aur 2 jude hain aur ek stretch banate hain. Baaki do chunav me do-do stretches hain, to jod 5 hai.

## Samasya samjho

- Din poore numbers hain, isliye `1..2` aur `3..4` ke beech koi gap nahi.
- Chunav loan number se hota hai, to barabar loans bhi alag chunav banate hain.
- Jod bahut bada ho sakta hai, isliye modulo `1000000007` print hota hai.

> **Note:** Har stretch ka theek ek pehla din hota hai. Pehle din gino to stretches gin liye.

## Hal tak pahuncho

### Example 1: same start wale do loans

Loans 2..3, 2..5 aur 6..7 lo aur `k = 2`. Din 2: din 1 par koi loan open nahi, aur yahan 2 loans start hote hain. Kul chunav 3 hain, bina kisi start wale 0, to din 2 se 3 milta hai. Din 6: din 5 par ek loan open hai. Baaki 2 loans se 1 chunav banta hai, aur din 6 wale loan se bhi bachne wale 0, to 1 milta hai. Jod 4 hai.

**Kyun ye example?** Do loans ka start day same hai, aur loan-by-loan ginti yahin galat hoti hai.

### Brute force

`C(n, k)` me se har chunav ke loans jodo. 40000 loans par chunavon ki ginti me hazaaron digits hote hain.

### Optimal

Din `d` par stretch tabhi shuru hota hai jab `d − 1` par koi chuna loan open na ho aur koi chuna loan `d` se start ho. Maano `c` loans `d − 1` par open hain aur `s` loans `d` se start hote hain. Aise chunav `C(n − c, k) − C(n − c − s, k)` hain. `d` se start hone wale loans un `c` me nahi hote, isliye ghatana sahi hai. Starts aur ends sort karo: do pointers se har start day ka `c` mil jaata hai.

## Code likho

Input padho, `totalStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:loan-busy-stretches-over-all-p-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same start wale loans ko ek-ek karke lena, jisse ek hi chunav do baar ginta hai.

**Bahut saare chunavon me blocks ginne hain to wo jagah gino jahan block shuru ho sakta hai.**
