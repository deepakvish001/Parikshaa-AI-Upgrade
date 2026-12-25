## Samasya

**Kaunsi class book ki free copies ginti hai aur seedha print ho sakti hai?**

```text
Input       Output
godan 2     godan: 1 of 2 free
nirmala 1   godan: all 2 out
3           nirmala: all 1 out
1 1
1 1
1 2
```

`godan` 2 free se shuru hota hai. Pehle loan ke baad 1, doosre ke baad 0, to card `all 2 out` wale roop mein badal jaata hai. `nirmala` ki 1 copy hai aur ek loan mein out.

## Samasya samjho

- Refuse hui request ke baad wahi purana card print hota hai.
- Dono books alag objects hain aur unki ginti bhi alag.

> **Note:** jab koi copy nahi bachti to card se `free` shabd hat jaata hai.

## Hal tak pahuncho

### Example 1: sirf ek copy

Book `ramu` ki 1 copy hai. `takeBack()` kuch nahi karta, card kehta hai `ramu: 1 of 1 free`. `lend()` se free 0, card kehta hai `ramu: all 1 out`. Ek aur `lend()` kuch nahi badalta, aur `takeBack()` free ko wapas 1 karta hai.

**Kyun ye example?** isme ginti ke dono sire aur text ke dono roop aa jaate hain.

### Brute force

`main` fields padh kar har print par text jod sakta tha. Tab fields uske liye khule hone chahiye, aur khaali shelf wala rule har print par copy karna padta.

### Optimal

`title`, `copies` aur `free` ko private rakho. `lend` `free` ko tabhi ghatata hai jab wo zero se upar ho, `takeBack` tabhi badhata hai jab wo `copies` se neeche ho. `public String toString()` override karke dono roop mein se ek chuno aur string return karo. `println` ye method khud call karta hai, to class ke bahar ke program ko fields jaanne ki zaroorat hi nahi.

## Code likho

Ek `Book` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `toString` ko bina `public` likhna, jo compile nahi hota, ya uske andar print karke khaali string return karna, jisse text galat jagah aata hai.

**Class ko ek baar apna text do, phir uska har print sahi rahega.**
