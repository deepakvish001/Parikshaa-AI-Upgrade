## Samasya

**Shared parchiyon ki line simulate karo aur har `S` par batao kise prasad mila.**

```text
Input   Output
8 2     1
J 7     3
J 9     2
J 7     4
J 7
S
S
S
S
```

Insaan 1 aur 3 pehli parchi share karte hain, jisme 2 naam hue aur wo bhar gayi. Insaan 4 ko peeche nayi parchi milti hai, to kram 1, 3, 2, 4 hai.

## Samasya samjho

- Sirf group ki sabse nayi parchi naam le sakti hai.
- Wo abhi line me honi chahiye, aur us par `k` se kam naam likhe hon.
- Prasad pa chuke naam bhi ginti me rehte hain.

> **Note:** Parchi ke liye do numbers matter karte hain: kitne naam likhe gaye, aur unme se kitne abhi intezaar me hain.

## Hal tak pahuncho

### Example 1: naam ki line dobara nahi milti

k 2 lo. Group 4 ke insaan 1 aur 2 ek parchi bhar dete hain, aur insaan 1 ko prasad milta hai. Group 4 ka insaan 3 aata hai. Parchi par ek intezaar me hai par do naam likhe hain, to insaan 3 nayi parchi banata hai.

**Kyun ye example?** Ye "likhe hue" aur "intezaar wale" ko alag karta hai, aur zyadatar bugs yahin chhupte hain.

### Brute force

Parchiyon ki list rakho aur har aane wale par group khojo. Alag groups ke 100000 logon par ye karib 5 billion checks hain.

### Optimal

Parchiyon ko queue me rakho. Har parchi me logon ki apni queue aur naamon ki ginti hai. Ek map har group ki nayi parchi deta hai. Agar us par koi intezaar me hai aur ginti `k` se kam hai to use hi lo; warna nayi banao. Serve karte waqt aage wali parchi se ek insaan nikaalo, aur parchi khaali ho to use bhi.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:prasad-counter-group-slips-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: bhool jaana ki map aisi parchi ko point kar sakta hai jo line se hat chuki hai.

**Queue kram deti hai, aur map uske andar ka seedha darwaza.**
