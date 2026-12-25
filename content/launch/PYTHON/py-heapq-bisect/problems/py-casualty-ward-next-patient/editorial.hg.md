## Samasya

**Sabse serious patient ko, aur barabar mein sabse pehle aaye ko, hamesha kaise chunein?**

```text
Input           Output
5               meena 2
add A ravi 3    ravi 1
add A meena 7
add A arun 3
call A
call A
```

Meena ki severity 7 sabse badi hai, isliye use pehle bulaya jaata hai aur do patients bachte hain. Ravi aur Arun dono ki 3 hai; Ravi pehle add hua tha, isliye agla wahi hai.

## Samasya samjho

- `add` sirf rakhta hai; `call` chunta bhi hai aur hataata bhi hai.
- Dono wards alag objects hain, isliye har ek ko apni list chahiye.
- Pehle severity decide karti hai, phir add ka order, naam kabhi nahi.

> **Note:** do patients ka naam same ho sakta hai, isliye naam se pata nahi chalta ki pehle kaun aaya.

## Hal tak pahuncho

### Example 1: naye patient ke saath tie

dev ko 4 aur bala ko 4 ke saath add karo. Heap mein `(-4, 1, 'dev')` aur `(-4, 2, 'bala')` hain. Ek call dev deti hai. Ab asha ko 4 ke saath add karo, `(-4, 3, 'asha')`. Agli call bala deti hai, kyunki 2 chhota hai 3 se, chahe asha alphabet mein pehle ho.

**Kyun ye example?** arrival number ke bina tuples naam se compare hote aur asha pehle chali jaati.

### Brute force

Arrival order wali list rakho aur har call par pehli sabse badi severity dhundho. 20000 operations mein ek call hazaaron patients dekh sakti hai.

### Optimal

`heapq` list ko heap order mein rakhta hai, isliye `heappush` aur `heappop` sirf lagbhag `log n` lete hain. Wo hamesha sabse chhota item deta hai, isliye `-severity` rakho; sabse badi severity sabse chhota number ban jaati hai. Tuples part by part compare hote hain, to doosra part, jo counter sirf badhta hai, har tie suljha deta hai. Naam aakhir mein hai aur bas saath chalta hai.

## Code likho

Ek `Ward` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: `(-severity, name)` push karna, jisse barabar patients alphabet order mein serve hote hain.

**Tuple heap mein parts usi order mein likho jis order mein unhe decide karna hai.**
