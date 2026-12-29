## Samasya

**Har part ko uski needs ke baad banao, ya batao ki ye kyun nahi ho sakta.**

```text
Input              Output
6                  yes
add app 2 db log   yes
add log 0          yes
add db 1 file      yes
add file 0         made file#1 with -
get app            made db#2 with file#1
get log            made log#3 with -
                   made app#4 with db#2 log#3
                   got app#4
                   got log#3
```

App db maangta hai, aur db file maangta hai. Isliye file, db, log aur app isi kram mein bante hain. Baad mein log maangne par wahi object milta hai.

## Samasya samjho

- Recipe matlab naamon ki list aur ek maker. Jodne par kuch nahi banta, isliye jodne ka kram azaad hai.
- Chaal ke raaste par mila naam circle hai. Kisi aur raaste par pehle mila naam theek hai.
- Band karna ulta chalta hai, kyunki part band hone tak apni needs istemal kar sakta hai.

> **Note:** Jo classes apni needs maangti hain wo ek doosre ke constructor nahi bulati. Wo sab kaam yahan, ek hi jagah aa jaata hai.

## Hal tak pahuncho

### Example 1: ek canteen jisme counter, till aur printer hai

Counter ko till aur printer chahiye, till ko printer. Chaal printer 1, till 2 aur counter 3 banati hai. Printer do baar milta hai aur ek baar banta hai. Band hote hain 3, 2, 1.

**Kyun ye example?** Saajha part wahi case hai jise laaparwah check circle bol deta hai.

### Brute force

Parts ko jodne ke kram mein banao. Jab tak insaan list sort rakhe tab tak chalta hai, aur beech mein ek nayi need use tod deti hai.

### Optimal

`get` pehle ek raaste aur theek naamon ke set ke saath chalta hai aur kuch nahi banata. Chaal theek khatam ho to doosri chaal needs banati hai, phir part, aur use aise map mein rakhti hai jo kram yaad rakhta hai. `closeAll` us map ko ulta padhta hai.

```text
              Wiring ------------------> «interface» Maker
        add, get, closeAll    1 a name   make(parts): Part
                |                              ^
                | made, in order               |
                v                          NotingMaker
         «interface» Part                      |
          label, close                         | makes
                ^                              v
                +-------------------------- NotingPart
                                   (both the program's)
```

## Code likho

Ek `Wiring` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d + e) for a get, d the depth of the needs hai aur extra space O(n + e) hai.

Aam galti: Check aur banana ek hi chaal mein karna. Gadbad aakhri need par ho sakti hai, aur tab pehle parts khule reh jaate hain jinhe koi band nahi karega.

**Pehla tukda banane se pehle poora plan dekho.**
