**Function likho**

```c
void spin(int *first, int m, int d, long long k);
```

Jhalar mein `n` bulbs hain; bulb `i` ka rang `c_i` hai. Command `s d m k` `m` bulbs chunti hai: jagah `s`, `s + d`, `s + 2d`, ..., `s + (m - 1)d` wale (jagah 1 se ginti hai).

**In chune hue bulbs ke rang `k` chuni hui jagah daayein khisakte hain**, aur jo rang aakhri chune bulb se bahar girta hai wo pehle wale par laut aata hai. Negative `k` unhe `-k` jagah baayein khiskata hai. Baaki bulbs ka rang nahi badalta.

`first` pehle chune hue bulb ko point karta hai. Rang wahin ke wahin, pointers se badlo. `main` input padhta hai, `q` commands mein se har ek par `spin` call karta hai aur aakhri jhalar print karta hai.
