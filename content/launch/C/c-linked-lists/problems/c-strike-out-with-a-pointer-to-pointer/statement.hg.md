**`int strike(struct node **head, int pin)` likho.** Ye parcel chain ka **har** wo node hataata hai jiska `pin`, diye gaye `pin` ke barabar hai, har hataye node ko `free` se free karta hai, aur batata hai ki kitne hataye.

```c
struct node { int pin; int tag; struct node *next; };
```

`head` chain ke pehle pointer ka address hai, isliye pehla node bhi hat sakta hai. `tag` shuru mein parcel ki jagah hai, `1` se.

Baaki nodes apne order mein rehte hain, aur unme se koi doosre node par chala jaye ya badal jaye to program `broken` print karta hai. Program tumhari `free` calls bhi ginta hai; galat ginti bhi `broken` hai.
