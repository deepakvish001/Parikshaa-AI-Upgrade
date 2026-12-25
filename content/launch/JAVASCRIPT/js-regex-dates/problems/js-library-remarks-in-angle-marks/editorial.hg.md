## Samasya

**`<<` aur agle `>>` ke beech ka har text kaise jama karein?**

```text
Input                            Output
2                                2|torn page|late
DBMS <<torn page>> ok <<late>>   0
OS <<marks>
```

Pehli line mein har `<<` apne sabse paas wale `>>` se band hota hai, to `torn page` aur `late` milte hain. Doosri line mein akela `>` kuch band nahi karta, isliye koi remark nahi.

## Samasya samjho

- Remark ko sabse paas wala `>>` band karta hai, line ka aakhri nahi.
- Khaali remarks bhi gine jaate hain.

> **Note:** remark ke andar akela angle character aam text hai.

## Hal tak pahuncho

### Example 1: ek line par do remarks

`<<new>> and <<old>>` lo. Greedy `<<(.*)>>` pehle line ke ant tak bhaagta hai aur phir `>>` fit hone tak peeche aata hai. Wo aakhri `>>` par rukta hai aur `new>> and <<old` deta hai. Lazy `<<(.*?)>>` har character ke baad `>>` try karta hai, to `new` ke baad ruk jaata hai, aur agli search `old` dhoondhti hai.

**Kyun ye example?** ek hi remark ho to dono patterns same jawab dete hain, isliye galti chhup jaati hai.

### Brute force

`indexOf` se `<<` dhoondho, wahin se `>>` ke liye `indexOf`, text slice karo aur aage badho. Sahi hai, bas likhna lamba hai.

### Optimal

Andar ka text lazy group `(.*?)` se capture karo. `g` flag lagao aur pattern `matchAll` ko do, jo ek ke baad ek match object deta hai, har ek apne groups ke saath. `Array.from` mapping function se unhe group 1 ke texts ki list bana deta hai. Star zero characters bhi maanta hai, to khaali remark milta hai.

## Code likho

Input padho, `remarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * L * L) in the worst case hai aur extra space O(total length) hai.

Aam galti: `.+?` use karna, jise ek character lena hi padta hai; `<<>>` par wo closing mark paar kar jaata hai.

**Do delimiters ke beech sabse chhota text maango.**
