## Samasya

**Kaise pakka karein ki bina pay hua bill, kaise bhi khatam ho, sab wapas rakh de?**

```text
Input   Output
2 2     failed 6
5 1     ok 4
1 2     3 1
1 1 2
2 2 3
2 2
1 1 2
2 2 1
```

Pehla bill item 1 ke 2 leta hai, phir item 2 ke 3 maangta hai jahan 1 hi hai. Exception dono objects destroy karti hai aur 2 pieces wapas aate hain. Doosre bill mein sirf pehla object pay hota hai.

## Samasya samjho

- Har `Bill` sirf apni lines wapas karta hai, chahe dono ek hi stock use karein.
- Fail hua `take` stock aur bill ke notes dono pehle jaise chhode.

> **Note:** ek object pay karne se doosre ka kuch tay nahi hota.

## Hal tak pahuncho

### Example 1: ek cancel hua bill

Stock 9 aur 9 hai. Ek object item 1 ke 2 leta hai, doosra item 2 ke 3: stock 7 aur 6. Program throw karta hai. Dono destructors chalte hain aur stock phir 9 aur 9.

**Kyun ye example?** throw ke baad program ki kisi line ko kuch yaad nahi rakhna pada.

### Brute force

Wapas karne ke steps `catch` block mein likho. Yahan program tumhara nahi hai, aur block se nikalne ke har doosre raaste par wahi steps phir chahiye.

### Optimal

Object uthayi lines ki list rakhta hai. `take` pehle check karta hai, phir nikaalta hai, phir note karta hai. `pay` list saaf karta hai, to destructor ke paas wapas karne ko kuch nahi. C++ block se nikalne ke har raaste par destructor chalata hai, isliye rollback automatic hai.

## Code likho

Ek `Bill` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b * (k + n)) hai aur extra space O(k) hai.

Aam galti: check se pehle line note karna, jisse fail hui line wapas ho jaati hai jabki wo li hi nahi gayi.

**Default mein wapas karo, rakhna ho to jaan boojh kar.**
