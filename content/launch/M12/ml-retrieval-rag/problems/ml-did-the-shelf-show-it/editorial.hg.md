## Samasya

**Tukdon ki har row ko books ki row banao aur helper ko do marks do, jinka mean un sawaalon par ho jinhe mark kiya ja sakta hai.**

```text
Input        Output
1            0.250000 0.416667
3 5 6 2
2 2 4 1 4
3 0 3 5 -1
1 1 1 1 1
2 1 4
1 5
0
```

Sawaal 1 mein doosra tukda phir book 2 ka hai, isliye book 4 jagah 2 par aa jaati hai aur pehli 2 books mein gini jaati hai.

## Samasya samjho

- Pehla mark poochhta hai ki jo sahi hai uska kitna hissa dikha; doosra poochhta hai ki kitni jaldi dikha.
- `-1` koi book nahi hai aur koi jagah nahi leta.
- Bina sahi book wale sawaal ka koi mark hi nahi hota, 0 bhi nahi.

> **Note:** Dono marks sirf books dekhte hain. Tukdon ke andar ke words, aur helper kitna sure tha, inka koi kaam nahi.

## Hal tak pahuncho

### Example 1: chhe tukdon ki ek row

Row 7, 7, 3, 7, 9, 3 hai, sahi books 9 aur 5 hain, aur `k` 3 hai. Books hain 7, 3, 9. Book 9 pehli 3 mein hai aur book 5 gayab hai, isliye `found` 1/2 hai. Book 9 jagah 3 par hai, isliye `early` 1/3 hai.

**Kyun ye example?** Kachche tukdon mein book 9 paanchvi hai. Dohraye tukde hataye bina dono marks kam aate.

### Brute force

Har sawaal ke liye loop se alag alag books ki list banao aur usme dekho. Ye sahi hai, bas bahut sawaalon par Python mein dheema hai.

### Optimal

Har tukde ko apni row ke pehle wale tukdon se milao; jiske pehle koi barabar nahi, wo naya hai. Naye tukdon ki chalti ginti har book ki jagah hai. Hit wo naya tukda hai jiski book sahi hai. `k` tak ki jagah wale hits gino, aur hits par sabse bada `1 / place` lo. Mean sirf sahi book wale sawaalon par lo.

## Code likho

Input padho, `shelf_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · m²) hai aur extra space O(q · m²) hai.

Aam galti: Sahi book ko ek baar ginna par uske dohraye tukdon ki jagah chhod dena, jisse baad ki har book asli se buri dikhti hai.

**Pehle tay karo ki ek result kya hai, phir gino.**
