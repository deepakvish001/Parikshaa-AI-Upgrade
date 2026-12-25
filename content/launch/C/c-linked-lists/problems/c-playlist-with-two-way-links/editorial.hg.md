## Samasya

**Doubly linked list mein add, drop aur move kaise karein ki dono directions sahi rahein?**

```text
Input   Output
6       1 3
A 1 0   1 3
A 2 1   3 1
A 3 0
M 3 2
P
D 2
```

Shot 1 judta hai, phir 2 uske baad, phir 3 sabse aage, to 3, 1, 2 banta hai. 3 ko 2 ke baad le jaane se 1, 2, 3 hota hai, isliye `P` 1 aur 3 dikhata hai. 2 hataane par 1, 3 bachta hai.

## Samasya samjho

- `y = 0` ka matlab list ka sabse aage wala sira.
- List dono siron se padhi jaati hai, isliye har `prev` bhi sahi hona chahiye.
- Apne hi baad move karne se kuch nahi badalta.

> **Note:** program node ka address turant deta hai, isliye dhoondhne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: aakhri shot ko aage le jaana

4, 5, 6 lo aur 6 ko aage le jao. 6 nikaalne par 5 tail banta hai aur 5 ka `next` `NULL` hota hai. Aage lagaane par `6->next` 4, `4->prev` 6 aur head 6 ho jaata hai. Aage se 6, 4, 5 padhte hain, aur peeche se 5, 4, 6.

**Kyun ye example?** isme ek hi operation mein tail aur head dono badalte hain.

### Brute force

Ids ka array chal jaata hai, par har operation mein tees hazaar tak elements dhoondhne aur khisakane padte hain, to worst case lagbhag ek arab steps ka hai.

### Optimal

Node ke zyada se zyada do padosi hote hain. Use nikaalne ke liye dono ko aapas mein jodo; jahan padosi nahi, wahan `head` ya `tail` badlo. `at` ke baad lagaane ke liye pehle agla node yaad rakho, naye node ke dono pointers set karo, phir dono taraf isi tarah theek karo. Move in dono steps ka jod hai, jo `x == at` par chhod diya jaata hai. Har operation constant time leta hai.

## Code likho

Input padho, `move_after` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: sirf `next` pointers badalna, jisse list aage se sahi aur peeche se galat dikhti hai.

**Har aage wale link ke saath peeche wala link bhi badlo.**
