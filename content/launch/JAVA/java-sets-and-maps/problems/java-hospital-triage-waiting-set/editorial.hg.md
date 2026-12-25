## Samasya

**Severities badalti rahen aur patients jaate rahen, tab dono doctors ka jawab jaldi kaise den?**

```text
Input         Output
7             ravi
add ravi 5    meena
add meena 8   john
add john 5    none
gentle 4
next
next
next
```

`gentle 4` ke liye kam se kam 4 walon mein sabse kam severity 5 hai; Ravi John se pehle aaya. `next` phir severity 8 yaani Meena ko chunta hai. Sirf John bachta hai, aur uske baad room khaali hai.

## Samasya samjho

- Line ki jagah patient ki hai aur kisi bhi `change` ke baad bani rehti hai.
- `gentle` ko sabse chhoti kaafi severity chahiye, `next` ko sabse badi.

> **Note:** dono calls mein, ek hi severity ke andar pehle add hua jeetta hai.

## Hal tak pahuncho

### Example 1: change jo aage nahi koodta

X ko severity 6 se add karo, phir Y ko 2 se. Y ko 6 karo. Severity aur number se sorted set mein X phir Y hai, dono 6. `next` X ko leta hai. Phir `gentle 3` Y ko leta hai.

**Kyun ye example?** Y ki severity barabar ho gayi par wo X se aage nahi gaya.

### Brute force

List rakho aur har call par poori list khojo. `70000` events par ye `1` billion se zyada checks hain.

### Optimal

`TreeSet` ko severity se, phir arrival number se order karo. Number har patient ko alag banata hai, isliye set do ko kabhi ek nahi maanta. `id` se `HashMap` `change` aur `leave` ke liye object dhundhta hai; change matlab remove, badlo, add. Severity `s` aur number `-1` wale probe ka `ceiling` kam se kam `s` walon mein sabse kam severity ka pehla patient deta hai. `next` ke liye `last()` ki severity se probe karo.

## Code likho

Ek `Triage` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: set ke andar pade object ki severity badalna; tab tree galat order mein hota hai aur aage ki searches entries chhod deti hain.

**Jis cheez se sorted set sort karta hai, use andar rehte kabhi mat badlo.**
