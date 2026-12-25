Mess counter par meal tokens ke do dher hain, pile `1` aur pile `2`. Token sirf top par rakhe aur uthaye jaate hain. Har pile ek linked stack hai:

`typedef struct Node { int token; struct Node *next; } Node;`

`typedef struct { Node *top; int size; } Pile;`

**Ye chaar functions likho.** Node sirf `node_new(token)` se banao aur sirf `node_free(node)` se lautao; dono likhe hue hain aur zinda nodes ginte hain.

- `void pile_push(Pile *p, int token)` top par ek naya node rakhta hai.
- `int pile_pop(Pile *p, int *token)` top node hataata hai, uska token `*token` mein rakhta hai, node lautata hai aur `1` return karta hai. Pile khaali ho to `0` return karta hai.
- `int pile_move(Pile *from, Pile *to)` `from` ka top node lekar **wahi node** `to` ke top par rakhta hai, bina koi node banaye ya free kiye. Ye `1` return karta hai, ya `from` khaali ho to `0`.
- `void pile_clear(Pile *p)` har node lautata hai aur pile khaali chhodta hai.

`size` hamesha pile ke tokens ki ginti honi chahiye. `main` likha hua hai.
