## Samasya

**Chaar ticket ek hi round trip rule kaise share karein jabki fare sabka alag ho?**

```text
Input   Output
3       full 21 37
0 5     senior 21 37
2 10    pass 0 0
3 7     74
```

5 km ka full ticket 21 ka hai, aur dono taraf 42 minus 5 yaani 37. Senior 10 km ke 21 deta hai. Pass wala 7 km jaata hai jo free doori ke andar hai, isliye dono numbers 0 hain.

## Samasya samjho

- Variable ka type `Ticket` hai, par usme koi bhi child object ho sakta hai.
- `roundTrip` `final` hai, isliye uske neeche sirf fare badalta hai.

> **Note:** half ticket upar round karta hai, senior ticket neeche.

## Hal tak pahuncho

### Example 1: half ticket dono taraf

2 km lo. Full fare 15 hai. `HalfTicket` object 15 ka aadha upar round karke 8 deta hai. `roundTrip` `Ticket` mein likha hai, phir bhi uski `fare` call child ka method chalati hai, isliye jawab 16 minus 5 yaani 11 hai. 25 nahi, jo parent ke fare se aata.

**Kyun ye example?** isme parent ka code child ka rule use karta dikhta hai.

### Brute force

Ek class jisme `name` aur `fare` ke andar ticket code par `if` ho, wo bhi chalegi, par har naye ticket par har method badalna padega, aur ek branch bhooli to fare galat.

### Optimal

Java instance method run time par asli object dekhkar chunta hai. Isliye har child sirf `name` aur `fare` override karta hai. Parent ka `roundTrip` aur aas paas ka program `Ticket` variable par yahi methods call karte hain aur child wale version tak pahunchte hain. `super.fare(km)` se child full fare se shuru kar sakta hai. `@Override` compiler se check karwata hai ki header sach mein match karta hai.

## Code likho

Ek `Ticket` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: senior fare mein multiply se pehle divide karna, ya integer division se half fare ko neeche round hone dena.

**Kaunsa method chalega, ye object tay karta hai, variable nahi.**
