## Samasya

**Wo sabse pehla din batao jis din sabse zyada students kapde dhote hain, aur unki ginti.**

```text
Input   Output
3 10    6 3
2 3 3
```

Pehle student ke din 2, 4, 6, 8, 10 hain aur baaki dono me se har ek ke 3, 6, 9. Sirf din 6 teeno lists me hai, to us din 3 students hain.

## Samasya samjho

- Student kisi din theek tab kapde dhota hai jab `a[i]` us din ko divide karta hai.
- Same `a[i]` wale do students apne har din par do students gine jaate hain.
- Barabari me sabse pehla din jeetta hai.

> **Note:** Bheed wala din kisi student ka apna number ho, ye zaroori nahi. Aksar wo common multiple hota hai.

## Hal tak pahuncho

### Example 1: same number wale do students

`D = 12` aur values 4, 4, 6 lo. Count: do students ka 4 hai, ek ka 6. Din 4, 8, 12 me 2 jodo. Din 6, 12 me 1 jodo. Din 12 par 3 students hain, din 4 aur 8 par 2.

**Kyun ye example?** Jawab 12 kisi ka apna number nahi hai, aur repeat se badal jaata hai ki kaunsa din jeetega.

### Brute force

Har din ke liye har student check karo. 100000 students aur 500000 din, yaani kareeb 5·10^10 checks.

### Optimal

Ek array me har value ke students gino. Har value `v` jiska count hai, wo count din `v, 2v, 3v, ...` me jodo. Value `v` par `D / v` steps lagte hain, aur saari values ka `D / v` ka sum lagbhag `D log D` hai. Phir sabse bade total wala pehla din padho.

## Code likho

Input padho, `busiestDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-washing-room-busiest-da-run]]

Time complexity O(n + D log D) hai aur extra space O(D) hai.

Aam galti: har student ke liye alag se multiples walk karna. Jab bahut students ki value 1 ho, to wahi lambi walk baar-baar hoti hai.

**Same values ko group karo, phir unke multiples ek hi baar walk karo.**
