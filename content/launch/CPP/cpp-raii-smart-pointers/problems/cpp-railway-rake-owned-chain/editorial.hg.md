## Samasya

**Coaches ki do chains kaise rakhein jahan har coach ka ek owner ho, aur coaches unke beech move hon?**

```text
Input   Output
5       1 4 4 1
2 1 4   2 4 7 2
2 1 7   1 9 9 3
2 2 9   3 4 9 3
6 1 2   3 9 4 3
4 1     rake 9 7 4
        rake
```

Jodne par rake 2 ka head pointer rake 1 ke aakhri coach mein move hota hai. Kuch naya nahi banta, to teen coaches hain. Ulta karne par har link palat jaata hai.

## Samasya samjho

- `Coach::alive` dono rakes ke kul coaches ke barabar ho.
- `couple` doosra rake khaali karta hai, aur wo phir use ho sakta hai.

> **Note:** tail pointer sirf dekhta hai; wo kisi ka owner nahi.

## Hal tak pahuncho

### Example 1: ulta karo, phir peeche jodo

Coaches 1, 2, 3. Reverse se 3, 2, 1 milta hai aur purana head, coach 1, tail banta hai. Peeche 4 jodo: wo coach 1 par latakta hai, yaani 3, 2, 1, 4.

**Kyun ye example?** coach 3 par chhoota tail 4 ko wahan latkata aur 2 aur 1 destroy ho jaate.

### Brute force

Numbers `vector` mein rakho aur har change ke baad coaches dobara banao. Numbers sahi aate hain, par naye coaches bante hain aur ownership ka matlab hi kho jaata hai.

### Optimal

`head` ko `unique_ptr`, ek raw `tail` aur length rakho. Reverse ke liye aage wale node ka `next` nikaalo, us par bana hua hissa jodo, aur dohrao. Remove ke liye owner link ke pointer par chalo aur us link ko node ke `next` se badlo. `reverse`, `removeAll` aur `couple` mein tail dobara set karo. Destructor loop mein aage se hataata hai, to lambi chain recurse nahi karti.

## Code likho

Ek `Rake` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(q) hai.

Aam galti: `reverse` ya `couple` ke baad tail bhoolna, jo agle `addBack` par hi dikhta hai.

**Owner move karo, phir dekhne wale theek karo.**
