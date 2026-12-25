## Samasya

**Ek hi stunt artist ko do alag rakam kyun milti hai?**

```text
Input        Output
2 2          200 200 200 200
C 100        400 550 400 550
S 200 3 50
1 2
2 2
```

Member 2 ka rate 200, teen stunt aur fee 50 hai. Asli object `400 + 150 = 550` deta hai. Paper sheet mein `Crew` type ki copy hai, isliye sirf `400` bachta hai.

## Samasya samjho

- `vector<Crew>` `Crew` objects rakhta hai, `Stunt` kabhi nahi.
- Parameter `Crew c` bhi ek naya `Crew` object hai.

> **Note:** virtual copy ki madad nahi karta: copy sach mein `Crew` hai.

## Hal tak pahuncho

### Example 1: chhota shoot

Rate 50, 10 ke do stunt wala artist, ek din. `const Crew&` se call `Stunt::pay` par jaati hai: 70. By value do to base hisse se naya `Crew` banta hai jismein sirf rate 50 hai, aur uska `pay` 50 deta hai.

**Kyun ye example?** wahi object, wahi function call, do jawab.

### Brute force

Har member ke saath stunt ka data rakho aur dono jod haath se likho. Numbers mil jaate hain par types ke baare mein kuch nahi seekhte.

### Optimal

`pay` ko virtual banao aur `Stunt` mein override karo. Pointer ya reference se call asli object dekhta hai. Base variable mein copy `Stunt` ka joda hua sab kaat deti hai, ise slicing kehte hain.

## Code likho

Ek `Crew` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: `virtual` bhool jaana, jisse asli list bhi sirf daily rate deti hai.

**Polymorphic objects ko pointer ya reference ke peeche rakho, warna wo slice ho jaate hain.**
