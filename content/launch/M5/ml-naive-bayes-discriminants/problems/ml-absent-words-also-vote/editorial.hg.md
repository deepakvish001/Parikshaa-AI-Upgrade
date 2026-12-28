## Samasya

**Naye SMS ke liye har folder ka score nikalo, jo words hain aur jo nahi hain dono se, aur sabse achha folder chuno.**

```text
Input       Output
1           0 -1.67397643 -2.77258872
4 2 2 2 1   1 -2.77258872 -1.67397643
0 1 0
0 1 1
1 0 1
1 0 0
1 0
0 0
```

SMS `1 0` ke liye folder 0 se 1/2 · 3/4 · 1/2 = 0.1875 milta hai, jiska log -1.67397643 hai. Folder 1 se 0.0625 milta hai, isliye folder 0 chuna gaya.

## Samasya samjho

- Naye SMS mein `0` ek jaankari hai, khoyi hui value nahi: wo bhi ek term jodta hai.
- `alpha` har chance ko 0 aur 1 ke beech rakhta hai, isliye 0 ka log kabhi nahi lena padta.
- Scores logs hain, isliye negative hain, aur sabse bada wo hai jo 0 ke sabse paas hai.

> **Note:** Model maanta hai ki folder ke andar words ek doosre se independent hain. Ye aksar sach nahi hota, phir bhi folder ka chunaav aksar sahi nikalta hai.

## Hal tak pahuncho

### Example 1: ek word wali list

Folder 0 mein 3 SMS hain, sab mein word hai; folder 1 mein 1 SMS hai, bina word ke; alpha 1 hai. Chances 4/5 aur 1/3 hain. Bina word wale SMS ke liye products 3/4 · 1/5 = 0.15 aur 1/4 · 2/3 = 0.167 hain, isliye folder 1 jeetta hai.

**Kyun ye example?** Isme ek gair-maujood word teen guna bade folder ko hara deta hai.

### Brute force

Naye SMS, folders aur words par teen loops ek ek log jodte hain. Ye sahi hai, par limits par plain Python das lakh se zyada chhote steps karta hai.

### Optimal

Har folder ke words ek baar gino aur log p aur log(1 - p) ki tables banao, dono ki shape `(K, V)`. Ek SMS ke maujood words pehli table se chunte hain aur gair-maujood words doosri se. `Q` ka palti hui pehli table se product, plus `1 - Q` ka palti hui doosri table se product, ye kaam saare SMS ke liye ek saath karta hai. Phir har folder ke hisse ka log jodo.

## Code likho

Input padho, `score_messages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + mK) V) hai aur extra space O((n + m) V) hai.

Aam galti: Sirf `Q` wala matrix product lena. Tab bina kisi word wale SMS ka score bas folder ka hissa reh jaata hai.

**Haan ya na wale model mein har na bhi gina jaata hai.**
