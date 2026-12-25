## Samasya

**Naamon ki badhti list kaise rakhein jiska saara memory list ka apna ho?**

```text
Input          Output
7              yes
add meera      kabir
add kabir      2
add meera      none
remove meera   list
show 1         kabir
count          meera
show 5
```

Teen naam judte hain. `meera` hatane par sirf pehli jaati hai, to `kabir` aur `meera` bachte hain. Isliye `show 1` `kabir` hai, ginti 2 hai aur paanchva guest koi nahi.

## Samasya samjho

- `names` ek `char **` hai: pointers ki array, har pointer apne letters ke block par.
- Jo naam milta hai wo aise buffer mein hai jo call ke baad overwrite ho jaata hai.
- Hatane par baaki ka order wahi rehta hai.

> **Note:** yahan do tarah ka memory hai, pointer array aur strings, aur dono sambhalne hain.

## Hal tak pahuncho

### Example 1: buffer badal jaata hai

Maan lo buffer mein `diya` hai aur tum buffer ka address rakh lete ho. Agli command usi buffer mein `neel` padhti hai, aur list ab do baar `neel` kehti hai. Copy rakhi hoti to pehle block mein `diya` hi rehta. `diya` hatane ke liye wo block free karo aur `neel` wale pointer ko ek jagah left lao.

**Kyun ye example?** isse dikhta hai ki sirf address nahi, letters copy karne padte hain.

### Brute force

Har add par `count + 1` size ki nayi pointer array banao, purane pointers copy karo aur purani array free karo. Sahi hai, par poori array 3000 baar copy hoti hai.

### Optimal

`cap` rakho. `count` us tak pahunche to `realloc` se double karo, aur result ko pehle temporary pointer mein rakho jab tak pata na ho ki wo `NULL` nahi. Phir `strlen(name) + 1` bytes lo, naam copy karo aur rakho. Hatane ke liye `strcmp` se pehla barabar naam dhoondo, use free karo, baad ke pointers left khiskao aur `count` ghatao. Ant mein har string free karo, phir array.

## Code likho

Input padho, `addGuest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: naam `==` se compare karna, jo address compare karta hai, ya aakhri zero byte ka `+ 1` bhool jaana.

**Strings ki list array aur uski har string dono ki maalik hoti hai.**
