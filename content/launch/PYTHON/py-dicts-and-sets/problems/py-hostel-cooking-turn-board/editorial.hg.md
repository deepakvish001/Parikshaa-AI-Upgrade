## Samasya

**Dictionary ko aise kaise badlein ki keys ka order board ke rules par chale?**

```text
Input        Output
4            asha=5 om=3
set asha 5
set om 3
drop uma
show
```

`asha` aur `om` isi order mein add hote hain. `uma` kabhi add nahi hui, isliye drop kuch nahi badalta aur board `asha=5 om=3` dikhata hai.

## Samasya samjho

- Sirf naya naam ya `last` naam ko ant mein rakhta hai.
- Na maujood naam par `drop` ya `last` se program rukna nahi chahiye.

> **Note:** board print karne ko key aur value dono chahiye, jo `items()` saath mein deta hai.

## Hal tak pahuncho

### Example 1: update, phir move

`{"ram": 1, "lata": 2}` se shuru karo. `set ram 8` maujood key par likhta hai, to `ram=8 lata=2`. `last ram` 8 ko pop karta hai, bachta hai `lata=2`, phir `ram` dobara store hota hai: `lata=2 ram=8`.

**Kyun ye example?** isse dikhta hai ki likhna aur hilana do alag kaam hain.

### Brute force

Naamon ki ek list aur points ki ek list rakho aur haath se items khiskao. Sahi hai, par do lists ko saath rakhna padta hai, aur wahan ki har galti kisi naam ko galat points deti hai.

### Optimal

Dictionary keys ko insertion order mein rakhti hai. Maujood key par `board[name] = value` sirf value badalta hai. `board.pop(name, None)` use hatata hai aur na hone par chup rehta hai. `board[name] = board.pop(name)` hata kar dobara daalta hai, to naam ant mein chala jaata hai; pehle `name in board` check karo. Lines `for name, points in board.items()` se banti hain.

## Code likho

Input padho, `apply_change, board_lines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: `board[name] = board[name]` likh kar naam ke hilne ki ummeed karna.

**Update wahin rehta hai, dobara insert peeche jaata hai.**
