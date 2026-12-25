Ek godown mein `n` crates ek row mein hain, har ek par tag number hai. Request `i x j y` do lots batati hai: lot A jagah `i` se shuru `x` crates hai, aur lot B jagah `j` se shuru `y` crates. Jagah 1 se ginti hai, aur lot A, lot B shuru hone se pehle khatam ho jaata hai.

**Dono lots apni jagah badalte hain.** Lot B ab jagah `i` se shuru hota hai. Uske baad beech wale crates aate hain, aur unke baad lot A. Teeno hisson ke andar order wahi rehta hai. Lots ki length alag ho sakti hai, isliye beech wale crates bhi khisak sakte hain.

**Function likho**

```c
void exchange(int *a, int x, int *b, int y);
```

`a` lot A ke pehle crate ko aur `b` lot B ke pehle crate ko point karta hai, usi array mein. Crates ko wahin ke wahin pointers se lagao. `main` har request par ise call karta hai aur aakhri row print karta hai.
