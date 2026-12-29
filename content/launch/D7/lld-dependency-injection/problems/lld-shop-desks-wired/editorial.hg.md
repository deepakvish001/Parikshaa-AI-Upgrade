## Samasya

**Do desk likho jo diye gaye parts istemal karte hain, aur ek function jo shop ko jodta hai.**

```text
Input                    Output
6                        north asha paid 40
price north pen 20       40
order north asha pen 2   -1
order north ravi ink 1   no
refund north asha 50     40
total north              21 21 1
try 7 3
```

20 wale do pen 40 ke hain. 50 ka refund mana hota hai kyunki ledger mein 40 hai. Program ka apna desk program ke parts istemal karta hai, isliye uska 21 shop mein nahi dikhta.

## Samasya samjho

- Desk apni zarooratein constructor mein batata hai. Wo ek line padhne wala sab jaan leta hai.
- Desk ko nahi pata ki ledger aur kiske paas hai. Ye wiring tay karti hai.
- Catalog se har order par poocha jaata hai, kyunki daam badal sakta hai.

> **Note:** Isi ko dependency injection kehte hain. Iske liye framework nahi chahiye: constructor aur ek function kaafi hain.

## Hal tak pahuncho

### Example 1: ek shop jahan ink 9 ki hai

Ek ink order hoti hai, aur saajhe ledger mein 9 hai. 10 ka refund mana hota hai. 9 ka refund mil jaata hai, aur ledger mein 0 bachta hai.

**Kyun ye example?** Refund desk sahi faisla isliye kar paata hai kyunki uske paas order desk wala hi ledger hai.

### Brute force

Har desk ko apna ledger banane do. Har class akeli chalti hai, par ek desk par aaya paisa doosre ko pata nahi. Program test ledger bhi andar nahi de sakta.

### Optimal

Diye gaye parts private fields mein rakho aur sirf unhe istemal karo. `wireShop` ledger ek variable mein banata hai, use dono desk aur shop ko deta hai, aur isliye har call ek poori, alag shop banati hai.

```text
     wireShop(catalog, messenger)  makes one Ledger and joins:

        Shop ------------------------------+
         |            |                    |
     OrderDesk    RefundDesk               |
      |  |  |       |    |                 |
      |  |  +-------|----+--> Messenger    |
      |  +----------+-------> Ledger <-----+
      +---------------------> Catalog
```

## Code likho

Input padho, `wireShop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(1) hai.

Aam galti: Ek saajha static ledger. Ek shop ke saath theek lagta hai, aur do hote hi paisa mila deta hai.

**Class batati hai ki use kya chahiye, aur bahar wala tay karta hai ki use kya milega.**
