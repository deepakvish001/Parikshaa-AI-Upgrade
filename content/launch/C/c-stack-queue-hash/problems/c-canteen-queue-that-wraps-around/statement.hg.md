Students dinner ke liye `cap` kursiyon ke gol ghere par wait karte hain, numbers `0` se `cap - 1`. Wait karte hue koi kursi nahi badalta. Kursi `cap - 1` ke baad phir kursi `0` aati hai.

**Queue likho.** Type diya hua hai:

`typedef struct { int *chair; int cap; int head; int count; } Queue;`

`head` pehle student ki kursi hai aur `count` wait karne walon ki ginti. Students `head` se shuru karke ghere mein lagataar `count` kursiyon par baithe hain.

- `void queue_init(Queue *q, int cap)` `malloc` se `cap` kursiyon ka array leta hai aur `head = 0` wali khaali queue banata hai.
- `int queue_push(Queue *q, int roll)` `roll` ko aakhri student ke baad wali kursi par bithata hai. Wo kursi number return karta hai, ya saari kursiyan bhari hon to `-1`.
- `int queue_push_front(Queue *q, int roll)` beemar student ke liye hai, jo **pehle student se bhi aage** jaata hai: use `head` se pehle wali kursi par bithao aur `head` wahan le jao. Kursi number return karo, ya full ho to `-1`.
- `int queue_pop(Queue *q, int *roll)` pehle student ko serve karta hai: roll `*roll` mein rakho, `head` ko ek kursi aage karo aur `1` return karo. Koi wait na kar raha ho to `0`.
- `void queue_free(Queue *q)` array free karta hai.

Khaali queue par `queue_push` kursi `head` leta hai. `main` likha hua hai.
