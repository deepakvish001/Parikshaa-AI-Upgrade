## Samasya

**Ek ek move par theek karne ke baad bache minutes ke andaaze kya hain?**

```text
Input       Output
1           10.000000 6.000000 2.000000
3 4 0.5 1   3.000000
8 4 0
0 6 1
1 8 2
0 5 1
2 4 -1
```

Move 3 jagah 1 ka naya andaaza 6 leta hai, isliye jagah 0 ant mein 10 hai, aur chaar surprises 2, 4, 2, 4 ka average 3 hai.

## Samasya samjho

- `z = -1` ka matlab hai ki kuch nahi bacha, isliye target ka baad wala hissa 0 hai.
- Ek move sirf us jagah ka andaaza badalta hai jahan se wo nikla.
- Surprise ka size andaaza badalne se pehle naapa jaata hai.

> **Note:** Robot ko kabhi poori trip ki zaroorat nahi padti. Andaaza agle andaaze se theek hota hai, jo khud abhi kachcha ho sakta hai; dono saath mein sudharte hain.

## Hal tak pahuncho

### Example 1: do jagah, alpha 0.5, gamma 1

Andaaze 0 aur 0 hain. Move (0, 6, 1): surprise 6, jagah 0 ab 3 hai. Move (1, 4, -1): surprise 4, jagah 1 ab 2 hai. Move (0, 6, 1): target 6 + 2 = 8, surprise 5, jagah 0 ab 5.5 hai. Average surprise 5 hai.

**Kyun ye example?** Aakhri hisse ki khabar jagah 0 tak doosri trip mein hi pahunchti hai, har baar ek jagah peeche.

### Brute force

Statement ka niyam pehle se hi har move par ek chhota step hai. Ant ke liye ek extra entry, hamesha 0, wali dictionary ise seedha kar deti hai.

### Optimal

Pehle andaazon ko float mein copy karo. Har move par 0 ya `V[z]` lo, abhi ki table se surprise nikalo, uska size total mein jodo aur `V[s]` badlo. Saare moves arrays se ek saath nahi ho sakte, kyunki baad ka move wahi padhta hai jo pehle wale ne likha.

## Code likho

Input padho, `learn_minutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(S) hai.

Aam galti: `z = -1` ke saath `V[z]` likhna. Python tab bina kisi error ke aakhri jagah padh leta hai, aur khatam ho chuki trip chalti hui lagti hai.

**Agle andaaze se seekho, par ant ke baad koi agla andaaza nahi hota.**
