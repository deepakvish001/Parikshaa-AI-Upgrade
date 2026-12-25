## Samasya

**Waiting line aur har pupil ki limit wala lending desk kin collections se chalega?**

```text
Input         Output
7             shelf
c maths       got
b om maths    wait
b uma maths   1 uma
w maths       uma
r om maths    maths
l uma         no
r om maths
```

`uma` line mein pehli hai, isliye lauti hui copy use milti hai. Uske baad `om` ke paas kuch nahi.

## Samasya samjho

- Jagah li hui book ya wait se bharti hai, isliye line se book tak jaane par kuch nahi badalta.
- Ek title ki free copy aur wait karta pupil saath nahi hote.

> **Note:** Har niyam ek se zyada collection badalta hai.

## Hal tak pahuncho

### Example 1: line se book

`tia` `art` maangti hai jiski copy nahi: wo wait karti hai, ek jagah bhari. Copy aati hai: `tia` line se nikalti hai, `art` uski books mein aata hai, jagah abhi bhi ek. Wo lautati hai: book jaati hai, jagah khali hoti hai, aur copy shelf par rehti hai.

**Kyun ye example?** har step dikhata hai ki kaunse collections saath badalne chahiye.

### Brute force

Har line ko `ArrayList` rakho. Pupil pehle se wait kar raha hai ya nahi, ye dekhne ke liye poori line chalni padti hai; 30000 waiting aur 30000 requests ke saath bahut slow.

### Optimal

Chaar maps: title se free copies, title se `LinkedHashSet` line, member se books ka `TreeSet`, aur member se bhari jagah. Set wali line pupil ko O(1) mein dhoondhti, hataati aur pehle wale ko serve karti hai. `books` `List.copyOf` deta hai, pehle se alphabetical aur baad ke badlav se surakshit.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: line se serve karte waqt nayi jagah gin lena, to pupil jaldi ruk jaata hai.

**Har collection us sawaal se chuno jiska jawab jaldi chahiye.**
