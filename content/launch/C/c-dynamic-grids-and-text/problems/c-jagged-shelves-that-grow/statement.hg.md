Shelves wale rack ke functions likho. Har shelf par book numbers ek line mein hain aur har shelf ki lambai alag ho sakti hai.

```c
typedef struct { int *books; int len; int cap; } Shelf;
typedef struct { Shelf *shelves; int n; int cap; } Rack;
```

Rack `{NULL, 0, 0}` se shuru hota hai. Positions `i` aur `k` 0 se gine jaate hain aur hamesha valid hote hain.

- `void newShelf(Rack *r)` ant mein ek khaali shelf jodta hai.
- `void putBook(Rack *r, int i, int book)` `book` ko shelf `i` ke right end par rakhta hai.
- `int takeBook(Rack *r, int i)` shelf `i` ki sabse right wali book hata kar return karta hai, ya shelf khaali ho to `-1`.
- `void removeShelf(Rack *r, int i)` shelf `i` ko books samet hatata hai. Baad ke shelves upar aate hain aur unka order wahi rehta hai.
- `void swapShelves(Rack *r, int i, int k)` shelves `i` aur `k` ki jagah badalta hai.
- `void freeRack(Rack *r)` sab kuch free karta hai.

In ke aas paas ka program likha hua hai: wo commands padhta hai, shelf numbers check karta hai aur print karta hai.
