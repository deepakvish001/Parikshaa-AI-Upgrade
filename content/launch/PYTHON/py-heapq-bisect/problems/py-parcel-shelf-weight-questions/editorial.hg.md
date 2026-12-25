## Samasya

**Weights ko jaldi kaise jodein, hatayein aur range se ginein?**

```text
Input             Output
6                 3
0 put 50          1
0 put 20          no
0 put 50
0 between 20 50
0 lighter 50
0 take 30
```

Shelf par 20, 50, 50 hain. Teeno 20 se 50 tak hain, sirf 20 50 se kam hai, aur 30 hai hi nahi.

## Samasya samjho

- Barabar weight alag parcels hain, aur `take` ek hataata hai.
- `between` ke dono sire gine jaate hain, par `lighter` mein `w` khud nahi.
- Har room ka apna object hai.

> **Note:** `bisect` value na hone par bhi ek position deta hai.

## Hal tak pahuncho

### Example 1: copies aur gayab value

8, 3, 8 rakho. List `[3, 8, 8]` hai. `bisect_left(a, 8)` 1 hai aur `bisect_right(a, 8)` 3, to do parcels 8 ke hain. `take(5)` position 1 paata hai, par wahan 8 hai, 5 nahi, to kuch nahi hatta.

**Kyun ye example?** isse dono sire dikhte hain aur ye bhi ki `take` mein check kyun chahiye.

### Brute force

Koi bhi order rakho aur har sawaal par har parcel check karo. 30000 parcels aur 30000 sawaalon par ye 900 million checks hain.

### Optimal

Ek sorted list rakho. `bisect.insort` aadha karte hue jagah dhundhta hai aur wahan daalta hai; baad wale items khiskana tez memory copy hai. Sorted list mein range ke parcels ek hi block hain. Wo `bisect_left(a, low)` se shuru hota hai aur `bisect_right(a, high)` se pehle khatam, to antar hi ginti hai. Akela `bisect_left(a, w)` halke parcels ki ginti hai. `take` mein us position ko dekho aur tabhi hatao jab value sach mein `w` ho.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) for moving items, O(q log q) comparisons hai aur extra space O(q) hai.

Aam galti: dono siron par `bisect_left` lagana, jisse `high` weight wale parcels chhoot jaate hain.

**Left barabar values se pehle rukta hai, right unke paar jaata hai.**
