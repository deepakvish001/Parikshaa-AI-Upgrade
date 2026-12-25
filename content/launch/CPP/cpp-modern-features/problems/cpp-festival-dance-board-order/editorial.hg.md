## Samasya

**Kaunsa ek comparison teams ko points, phir faults, phir naam se order karta hai?**

```text
Input       Output
3 2         bala mor
mor 10 2    mor hans
hans 10 1   mor 11 2
bala 7 0    bala 10 1
bala 3 1    hans 10 1
mor 1 0
```

Pehle badlaav ke baad teeno teams ke 10 points hain; hans aur bala ka 1 fault hai, mor ke 2. Naam mein bala hans se pehle hai, to board bala, hans, mor hai. Doosre badlaav ke baad mor 11 par leader hai.

## Samasya samjho

- Zyada points accha hai, par kam faults aur chhota naam accha hai.
- Naam alag hain, to `set` mein koi do teams barabar nahi hoti.

> **Note:** `set` do elements ko same maanta hai jab koi bhi chhota na ho, isliye naam ko key banana zaroori hai.

## Hal tak pahuncho

### Example 1: points par barabar do teams

`ravi` lo jiske 8 points aur 2 faults hain, aur `tara` jiske 8 points aur 1 fault hai. Pehli key barabar hai, to doosri faisla karti hai: 1, 2 se chhota hai, to `tara` `ravi` se upar hai. Naam dekhe hi nahi jaate.

**Kyun ye example?** ye dikhata hai ki baad wali key tie ke baad hi matter karti hai.

### Brute force

Saadi list rakho aur har badlaav ke baad teen `if` wale comparator se sort karo. 2000 badlaav aur 1000 teams par ye lagbhag do crore comparisons hain, aur `if` mein galti aasaan hai.

### Optimal

`std::tie` strings copy kiye bina references ka tuple banata hai. Tuples pehla element compare karte hain, aur tie par hi agle par jaate hain. Left mein `a` ki keys aur right mein `b` ki likho, par points swap karo, taaki zyada points chhota gine jaayein. Phir `set` leader ko `begin()` par aur aakhri team ko `rbegin()` par rakhta hai.

## Code likho

Input padho, `operator<` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: points ulte karne ke liye poore tuples swap karna, jisse faults aur naam bhi ulte ho jaate hain.

**Har side ek `tie`, aur sirf ulti chalne wali keys swap karo.**
