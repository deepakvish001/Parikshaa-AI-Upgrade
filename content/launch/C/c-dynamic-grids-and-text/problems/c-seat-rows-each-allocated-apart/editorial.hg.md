## Samasya

**Aisi seating grid kaise banayein jisme har row apna alag block ho aur akeli hataayi ya badli ja sake?**

```text
Input     Output
2 3 4     5
1 0 2 7   5 0 0
1 1 0 5   0 0 7
2 0 1
4 0
```

7 row 0 ki aakhri seat par jaata hai aur 5 row 1 ki pehli seat par. Swap rows badal deta hai, to ab row 0 ka total 5 hai aur row 1 mein 7 hai.

## Samasya samjho

- `seats[i]` row `i` ki pehli seat ka pointer hai, aur `seats[i][j]` ek seat hai.
- Program single rows ko khud free karta hai, isliye har row apne `calloc` se aani chahiye.

> **Note:** ek bade block ko rows mein kaatoge to ek row free karte hi sab toot jaayega.

## Hal tak pahuncho

### Example 1: do chhoti rows ka swap

Maano rows mein `1 2` aur `8 9` hain. Array mein do addresses hain, har row ka ek. Swap mein purana pehla address temporary mein rakho, doosra address jagah 0 par laao aur temporary ko jagah 1 par. Ab `seats[0]` se `8 9` milta hai aur `seats[1]` se `1 2`. Ek bhi seat copy nahi hui.

**Kyun ye example?** isse dikhta hai ki row sirf ek pointer hilane se hil jaati hai.

### Brute force

Dono rows ko ek temporary `int` se seat by seat badlo. Seats sahi aati hain, par har swap mein `c` steps lagte hain jabki do pointers kaafi the.

### Optimal

Pehle `r` pointers allocate karo. Phir loop mein har pointer ko `calloc` se `c` zeros ki row do. Rows swap karne ke liye pointers swap karo. Total ke liye row ki `c` seats par chalo. Free karne ke liye pointer array par chal kar har row free karo, aur uske baad hi array, kyunki array gaya to rows ke address kho jaate hain.

## Code likho

Input padho, `make_seats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * c + q * c) hai aur extra space O(r * c) hai.

Aam galti: sirf pointer array free karna, jisse har row hamesha ke liye allocated reh jaati hai.

**Bahar se andar allocate karo, andar se bahar free karo.**
