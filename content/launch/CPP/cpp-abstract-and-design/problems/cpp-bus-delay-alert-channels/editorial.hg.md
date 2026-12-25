## Samasya

**Alerts ko aise kaise design karein ki bhejne wala loop kabhi na pooche subscriber kis tarah ka hai?**

```text
Input              Output
4                  APP ravi #1: late
add app ravi       sent 1
add speaker gate   APP ravi #2: !jam
send late          SPEAKER gate: JAM
send !jam          sent 2
```

`late` mein mark nahi hai, isliye sirf app deliver karta hai aur count 1 hai. `!jam` dono deliver karte hain.

## Samasya samjho

- Jo speaker chup rahe wo `sent` mein nahi gina jaata.
- `#` ke baad wala number ek subscriber ka hai, chahe do ka naam same ho.

> **Note:** message sirf SMS ke liye kaata jaata hai.

## Hal tak pahuncho

### Example 1: baad mein judne wala

Ek app user jodo, `x` bhejo, doosra app user jodo aur `y` bhejo. `y` par pehla user `#2` aur doosra `#1` dikhata hai. Ek shared counter `#2` aur `#3` print karta.

**Kyun ye example?** ginti har object ke andar honi chahiye.

### Brute force

Kind strings aur naam ki list rakho, aur bhejne wale loop mein ek lamba `if` likho, app ki ginti ke liye alag array ke saath. Chalta hai, par har naya channel us loop ko badalta hai.

### Optimal

`Channel` sirf wo batata hai jo har channel kar sakta hai: message lo aur batao ki line bani ya nahi. Pure virtual function use abstract banata hai, isliye saada `Channel` nahi ban sakta. Har child `send` override karta hai aur apni zaroorat ki cheez rakhta hai, yahan app ka counter. Loop base pointer se call karta hai aur virtual dispatch sahi body chunta hai. Kind sirf `makeChannel` padhta hai.

## Code likho

Input padho, `makeChannel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * s) hai aur extra space O(s) hai.

Aam galti: app counter ko `static` banana, jisse saare app users ek hi number share karte hain.

**Jo alag hai use children mein rakho aur loop ko mat chhedo.**
