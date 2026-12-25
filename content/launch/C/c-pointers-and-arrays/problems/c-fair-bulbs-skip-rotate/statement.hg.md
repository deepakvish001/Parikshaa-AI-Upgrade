Gaon ke mele mein `n` rangeen bulbs ki ek lambi jhalar tangi hai. Bulb `i` ka rang `c_i` hai. Electrician `q` commands `s d m k` deta hai. Har command `m` bulbs chunti hai: jagah `s`, `s + d`, `s + 2d`, ..., `s + (m - 1)d` wale (jagah 1 se ginti hai).

**In chune hue bulbs ke rang `k` chuni hui jagah daayein khisakte hain**, aur jo rang aakhri chune bulb se bahar girta hai wo pehle wale par laut aata hai. Negative `k` unhe `-k` jagah baayein khiskata hai. Baaki bulbs ka rang nahi badalta.

**Function likho**

```c
void spin(int *first, int m, int d, long long k);
```

`first` pehle chune hue bulb ko point karta hai. Rang wahin ke wahin, pointers se badlo. `main` input padhta hai, har command par `spin` call karta hai aur aakhri jhalar print karta hai.
