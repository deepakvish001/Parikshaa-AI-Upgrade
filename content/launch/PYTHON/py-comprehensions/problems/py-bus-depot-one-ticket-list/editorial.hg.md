## Samasya

**Buses, trips aur tickets ko padhne layak numbers ki ek list kaise banate hain?**

```text
Input       Output
2           4 47
2           11 12 13 11
2 11 0
1 12
1
3 13 0 11
```

Bus dar bus aur trip dar trip padhne par 11, 0, 12, 13, 0, 11 milte hain. Zeros ke bina chaar numbers bachte hain, jod 47 hai.

## Samasya samjho

- Teen layers: depot, bus, trip.
- Sirf `0` hatta hai; repeats rehte hain.
- Khali buses aur trips kuch nahi jodti.

> **Note:** `depot` ke andar ki lists wahi objects hain jo program ke paas hain, to ek badli to input badla.

## Hal tak pahuncho

### Example 1: khali trip wali bus

Ek bus lo jiski trips `[8, 0]`, `[]` aur `[9]` hain. Pehli trip 8 deti hai aur 0 chhodti hai. Khali trip kuch nahi deti, kyunki uska andar wala loop zero baar chalta hai. Teesri 9 deti hai. Result `[8, 9]` hai.

**Kyun ye example?** isse dikhta hai ki khali list ke liye koi alag case nahi chahiye.

### Brute force

`append` wale teen nested loops. Har number ko ek baar chhute hain aur tez hain; comprehension wahi teen loops ek line mein hai.

### Optimal

Har layer ka ek `for` likho, bahar se andar: `for bus in depot`, phir `for trip in bus`, phir `for ticket in trip`. Filter ant mein aata hai aur `ticket` sabse aage. Har number nayi list mein ek baar judta hai, to time trips aur tickets ki ginti ke anupaat mein hai.

## Code likho

Input padho, `all_tickets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total) hai aur extra space O(total) hai.

Aam galti: `sum(rows, [])` se jodna. Har kadam ek nayi list banata hai aur pichhle saare numbers copy karta hai, to 100000 trips par arbon copies hoti hain.

**Har layer ke liye ek `for` se seedha karo, lists ko baar baar jod kar kabhi nahi.**
