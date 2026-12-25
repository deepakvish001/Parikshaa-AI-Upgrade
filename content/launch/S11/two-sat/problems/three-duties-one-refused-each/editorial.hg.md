## Samasya

**Har insaan ko uski do manzoor duties me se ek do, taaki saari "same" aur "different" demands poori hon.**

```text
Input   Output
3 2     CCS
LSC
1 2 1
2 3 0
```

Person 1 aur 2 ko barabar hona hai. Unki akeli common duty C hai. Person 3 ko C se alag hona hai, to wo S leta hai.

## Samasya samjho

- Duties teen hain, par har insaan ke paas asal me sirf do hain.
- Ek demand do logon ki baat karti hai, zyada ki nahi.
- Koi bhi valid plan chalega.

> **Note:** Agar har insaan ke teeno choice khule hote, to ye graph colouring hota, jiska koi fast tareeka nahi hai. Ek inkaar hi ise aasaan banata hai.

## Hal tak pahuncho

### Example 1: ek chain jo duty majboor karti hai

Inkaar L, L, S hain. Pehli demand kehti hai persons 1 aur 2 alag hon, doosri kehti hai persons 2 aur 3 same hon. Person 2 S ya C leta hai aur person 3 L ya C, to dono C lete hain. Person 1 ko C se alag hona hai, to wo S leta hai. Jawab SCC valid hai.

**Kyun ye example?** Isse dikhta hai ki ek insaan ka inkaar "same" demand ke zariye doosre ko bhi rokta hai.

### Brute force

Har insaan ki dono allowed duties try karo aur saari demands check karo. Ye 2^n plans hain, 50000 logon ke liye namumkin.

### Optimal

Insaan ke variable ka matlab rakho "apni pehli allowed duty leta hai"; uska negation matlab doosri. To har (insaan, duty) jodi ya to ek literal hai ya hoti hi nahi. "Different" demand me har duty ke liye dono literal ek saath true nahi ho sakte. "Same" demand me ek literal doosre ko imply karta hai; doosra ho hi nahi to pehla literal apne negation ko imply karta hai. Har arrow ka contrapositive bhi jodo, strongly connected components nikalo, aur koi variable apne negation ke saath ek component me ho to fail. Warna wo literal chuno jiska component Tarjan ki numbering me pehle aata hai.

## Code likho

Input padho, `dutyPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-duties-one-refused-each-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: "same" ko tabhi sambhalna jab dono wo duty le sakte hon. Jab ek nahi le sakta, to doosre ko bhi rokna padta hai.

**Jab har variable ke paas sirf do values bachi hon, to 2-SAT socho.**
