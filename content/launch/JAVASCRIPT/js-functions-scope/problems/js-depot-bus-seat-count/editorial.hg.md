## Samasya

**Ek fixed seat limit aur ek badalti ginti rakho, dono sahi word se declare karke.**

```text
Input   Output
5 4     yes 3
1 3     no 3
1 4     2
2 1     0
3 0     locked
```

Bus mein 5 seats hain. Teen chadhte hain. Chaar aur aate to 7 ho jaate, isliye unhe mana kar diya jaata hai aur ginti 3 rehti hai. Ek utarta hai to 2 bachte hain, aur depot lautne par 0. Aakhir mein `SEATS` badalne ki koshish fail hoti hai, isliye aakhri line `locked` hai.

## Samasya samjho

- Group poora chadhta hai ya bilkul nahi.
- Program khud `onBoard` mein likhta hai, isliye us naam ko nayi value leni chahiye.
- Program `SEATS` mein bhi likhne ki koshish karta hai, aur wo fail honi chahiye.

> **Note:** jo group aakhri seat tak bilkul bhar deta hai wo phir bhi aa jaata hai.

## Hal tak pahuncho

### Example 1: ek chhoti minibus

4 seats lo. 4 ka group aata hai: `0 + 4` 4 se zyada nahi, to sab chadhte hain aur ginti 4 hai. 1 ka group aata hai: `4 + 1` 4 se zyada hai, to mana. Phir 6 utarna chahte hain, par sirf 4 hain, to ginti 0 ho jaati hai aur kabhi negative nahi hoti.

**Kyun ye example?** isme dono hadein dikhti hain, bhari bus aur khali bus.

### Brute force

Har chadhne wale ke liye list mein ek entry daalo aur har utarne wale ke liye ek nikalo. Jawab sahi aate hain, par jo baat ek number bata deta hai uske liye list mein 1000 entries tak ho sakti hain.

### Optimal

Seats ki ginti kabhi nahi badalti, isliye use `const` se declare karo; phir koi use badalne ki koshish kare to JavaScript `TypeError` deta hai. Logon ki ginti badalti hai, isliye use `let` se declare karo. Dono functions ke bahar rehte hain, to `board`, `leave` aur program ek hi do naam dekhte hain. `board` pehle dekhta hai ki `onBoard + k` `SEATS` ke andar hai ya nahi, tabhi jodta hai. `leave` 0 aur `onBoard - k` mein se bada leta hai.

## Code likho

Input padho, `board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ginti ko `const` se declare karna, jo pehle badlav par crash karta hai, ya limit ko `let` se, jisse wo overwrite ho sakti hai.

**Shuru `const` se karo, aur `let` tabhi banao jab naam ko sach mein nayi value chahiye.**
