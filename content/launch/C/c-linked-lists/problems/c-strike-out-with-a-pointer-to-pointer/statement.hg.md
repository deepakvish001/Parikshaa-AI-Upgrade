Ek post office parcels ki chain rakhta hai. Har parcel ek node hai jisme `pin` code, `tag` (shuru mein uski jagah, `1` se) aur pointer `next` hai. Baar baar koi route band hota hai, aur us pin ke saare parcels chain se nikalne hote hain.

**`int strike(struct node **head, int pin)` likho.** Ye **har** wo node hataata hai jiska `pin`, diye gaye `pin` ke barabar hai, har hataye node ko `free` se free karta hai, aur batata hai ki kitne hataye. `head` chain ke pehle pointer ka address hai, isliye pehla node bhi hat sakta hai.

```c
struct node { int pin; int tag; struct node *next; };
```

Baaki nodes apne order mein rehte hain, aur unme se koi doosre node par chala jaye ya badal jaye to program `broken` print karta hai. Program tumhari `free` calls bhi ginta hai; galat ginti bhi `broken` hai.
