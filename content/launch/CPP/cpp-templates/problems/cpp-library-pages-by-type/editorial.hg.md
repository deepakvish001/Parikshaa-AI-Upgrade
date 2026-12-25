## Samasya

**Ek hi template numbers, titles, pointers, shelves aur pairs ke kisi bhi mel mein pages kaise gine?**

```text
Input        Output
4            num 7
1 7          title 5
2 maths      shelf(ptr(num)) 7
4 3 5 -1 2   ptr(shelf(num)) 0
8 -1
```

Title `maths` 5 ginta hai. Pointers ki shelf mein gayab record kuch nahi jodta, isliye total 5 + 2 hai. Poori shelf ka null pointer 0 ginta hai par label poora rehta hai.

## Samasya samjho

- Label sirf type par nirbhar hai, isliye data na ho tab bhi print hota hai.
- Zero ka pointer aur null pointer dono 0 dete hain, alag wajah se.

> **Note:** khaali shelf aur null pointer alag shapes hain jinka total ek hai.

## Hal tak pahuncho

### Example 1: shelves ke pointers ki shelf

Ek shelf lo jisme do pointers hain, ek shelf 4, 6 ka aur ek null. Vector wala version har element ke liye pointer wale version se poochhta hai. Pehla pointer null nahi, to wo numbers ke vector wale version se poochhta hai, jo 4 aur 6 jodta hai. Doosra pointer 0 deta hai. Total 10 hai aur label `shelf(ptr(shelf(num)))`.

**Kyun ye example?** har layer ek baar sambhalti hai, aur baaki inner type tay karta hai.

### Brute force

Har shape ke liye alag function likho, apne loops aur null checks ke saath. Aaj ke shapes ke liye chalta hai, par har nayi nesting ko naya function aur galti ka naya mauka chahiye.

### Optimal

General `Pages<T>` numbers sambhalta hai. `std::string` ke liye full specialisation hai. `U*`, `std::vector<U>` aur `std::pair<A, B>` ke liye partial specialisations hain, aur har ek apne inner types ka `Pages` call karta hai. Compiler har layer ke liye sabse special version chunta hai, isliye kitni bhi gehri nesting in paanch tukdon se ban jaati hai. Saare jod `long long` mein hain.

## Code likho

Ek `Pages` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total items) hai aur extra space O(depth) hai.

Aam galti: `int` mein jodna; sau crore pages wale paanch records hi use overflow kar dete hain.

**Bahari shape ke liye specialise karo aur inner type ko apna version call karne do.**
